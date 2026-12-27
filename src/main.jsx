import React from "react";
import { createRoot } from "react-dom/client";
import App from "./Portfolio.jsx";
import NotFound from "./NotFound.jsx";
import "./index.css";
import "./effects.js";
createRoot(document.getElementById("root")).render(
  window.__PAGE__ === "404" ? <NotFound /> : <App />,
);
