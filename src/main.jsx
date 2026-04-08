import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "./i18n";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Archive from "./(pages)/Archive/Page.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/archive" element={<Archive />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
