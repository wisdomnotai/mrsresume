import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Landing from "./pages/Landing";
import Builder from "./pages/Builder";
import AppLayout from "./components/AppLayout";
import NotFound from "./components/NotFound";

import "./styles/App.css";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const location = useLocation();
  const containerRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.75, ease: "power3.out", clearProps: "transform" }
      );
    }, containerRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [location.pathname]);

  return (
    <div ref={containerRef}>
      <Routes location={location} key={location.key}>
        <Route path="/" element={<Landing />} />
        <Route path="/builder" element={<AppLayout><Builder /></AppLayout>} />
        <Route path="/404" element={<AppLayout><NotFound /></AppLayout>} />
        <Route path="*" element={<AppLayout><NotFound /></AppLayout>} />
      </Routes>
    </div>
  );
}

export default App;
