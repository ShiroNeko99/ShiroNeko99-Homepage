import { Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import Archive from "./(pages)/Archive/Page.jsx";
import "./i18n";

/** Shared by the browser entry (main.jsx) and the build-time prerender (entry-server.jsx). */
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/archive" element={<Archive />} />
    </Routes>
  );
}
