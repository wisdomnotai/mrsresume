import { Routes, Route, Navigate } from "react-router-dom";

import Landing from "./pages/Landing";
import Builder from "./pages/Builder";
import AppLayout from "./components/AppLayout";
import NotFound from "./components/NotFound";

import "./styles/App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/builder" element={<AppLayout><Builder /></AppLayout>} />
      <Route path="/404" element={<AppLayout><NotFound /></AppLayout>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
