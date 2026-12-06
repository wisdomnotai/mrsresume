import { z } from "zod";

export const config = { api: { bodyParser: true } };

const text = z.string().max(10000);
const resumeSchema = z.object({
  personalInfo: z.object({
    firstName: text,
    lastName: text,
    jobTitle: text,
    email: text,
    phone: text,
    location: text,
    linkedin: text,
    x: text.optional().default(""),
    instagram: text.optional().default(""),
    github: text.optional().default(""),
  }),
  education: z.array(z.object({
    school: text,
    degree: text,
    fieldOfStudy: text,
    startDate: text,
    endDate: text,
  })).max(20),
  experience: z.array(z.object({
    company: text,
    jobTitle: text,
    location: text,
    startDate: text,
    endDate: text,
    description: text,
  })).max(30),
  skills: z.array(text).max(100),
  projects: z.array(z.object({
    name: text,
    description: text,
    technologies: text,
    projectUrl: text,
  })).max(30),
});

const requestSchema = z.object({
  resumeData: resumeSchema,
  targetJobTitle: z.string().max(200).optional().default(""),
  targetJobDescription: z.string().max(12000).optional().default(""),
}).strict();

const outputSchema = z.object({
  resumeData: resumeSchema,
  suggestions: z.array(z.string().max(500)).max(20).default([]),
  keywords: z.array(z.string().max(100)).max(50).default([]),
});

function sendJson(response, status, payload) {
  response.status(status);
  response.setHeader("Content-Type", "application/json");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(payload));
}

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return sendJson(response, 405, { error: "Method not allowed." });
  }

  if (!process.env.GROQ_API_KEY) {
    return sendJson(response, 503, {
      error: "AI optimization is temporarily unavailable. GROQ_API_KEY has not been configured.",
    });
  }

  const contentLength = Number(request.headers["content-length"] || 0);
  if (contentLength > 100000) {
    return sendJson(response, 413, { error: "Request is too large." });
  }

  let body;
  try {
    body = typeof request.body === "string" ? JSON.parse(request.body) : request.body;
  } catch {
    return sendJson(response, 400, { error: "Malformed JSON request body." });
  }

  if (!body || typeof body !== "object") {
    return sendJson(response, 400, { error: "Invalid request body." });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return sendJson(response, 422, { error: "Resume data is incomplete or invalid." });
  }

  const { resumeData, targetJobTitle, targetJobDescription } = parsed.data;

  const prompt = `You are an ATS-focused resume editor.

Use only the supplied facts. Never invent employment history, degrees, qualifications, companies, dates, certifications, metrics, achievements, skills, or identity details.
Do not add skills not supplied by the user. Preserve the user's identity and contact information exactly. If information is insufficient, improve only what is available and preserve original meaning.

Rewrite experience and project descriptions into clear, professional, achievement-oriented bullets only when the source supports it. Improve grammar and action verbs. Organize skills into an array of concise relevant skill strings only from supplied skills. Identify job-description keywords without adding them as claims or skills.

Target job title: ${targetJobTitle || "Not provided"}
Target job description: ${targetJobDescription || "Not provided"}

Resume data JSON:
${JSON.stringify(resumeData)}

Return the complete resumeData using the same structure and fields. Improve text only. Keep array lengths and entries unchanged unless text is empty. Return useful manual suggestions and keywords. Do not include private commentary or markdown.`;

  const models = [
    process.env.GROQ_MODEL,
    "llama-3.3-70b-versatile",
    "llama-3.1-8b-instant",
  ].filter((model, index, models) => model && models.indexOf(model) === index);

  let lastError = null;

  for (const model of models) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 45000);

    try {
      const providerResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content: "You are an ATS-focused resume editor. Return only valid JSON matching the requested schema. Never invent facts or identity details.",
            },
            { role: "user", content: prompt },
          ],
        }),
        signal: controller.signal,
      });

      const raw = await providerResponse.text();
      let providerPayload;

      try {
        providerPayload = JSON.parse(raw);
      } catch {
        throw new Error(`Groq returned malformed JSON (HTTP ${providerResponse.status}).`);
      }

      if (!providerResponse.ok) {
        const providerMessage = providerPayload?.error?.message || providerPayload?.error || "AI provider request failed.";
        const providerError = new Error(String(providerMessage));
        providerError.status = providerResponse.status;
        throw providerError;
      }

      const content = providerPayload?.choices?.[0]?.message?.content;
      if (!content || typeof content !== "string") {
        throw new Error("Groq returned no resume content.");
      }

      let generated;
      try {
        generated = JSON.parse(content);
      } catch {
        throw new Error("The AI returned malformed resume JSON.");
      }

      const validated = outputSchema.safeParse(generated);
      if (!validated.success) {
        throw new Error("The AI response did not match the resume schema.");
      }

      return sendJson(response, 200, validated.data);
    } catch (error) {
      lastError = error;

      const message = String(error?.message || "").toLowerCase();
      const status = error?.status || error?.statusCode;

      if (status === 401 || status === 403) {
        return sendJson(response, 502, { error: "AI provider authentication failed. Check the GROQ_API_KEY server configuration." });
      }

      if (status === 429) {
        return sendJson(response, 429, { error: "AI service rate limit reached. Please wait and try again." });
      }

      if (controller.signal.aborted) {
        return sendJson(response, 504, { error: "The AI service took too long to respond. Please try again." });
      }

      if (
        status === 400 ||
        status === 404 ||
        status === 405 ||
        status === 422 ||
        message.includes("malformed") ||
        message.includes("schema") ||
        message.includes("no resume content") ||
        (message.includes("model") && (
          message.includes("decommissioned") ||
          message.includes("does not exist") ||
          message.includes("not found") ||
          message.includes("not available")
        ))
      ) {
        continue;
      }

      continue;
    } finally {
      clearTimeout(timeout);
    }
  }

  const finalMessage = String(lastError?.message || "").toLowerCase();
  if (finalMessage.includes("network") || finalMessage.includes("fetch failed") || finalMessage.includes("timeout")) {
    return sendJson(response, 502, { error: "Could not reach the AI provider. Please try again." });
  }

  return sendJson(response, 502, { error: "Resume optimization failed. The provider returned an unusable response." });
}
