import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Point the page background image at the right folder: "/" locally and on
// Vercel, "/<repo-name>/" on GitHub Pages (see vite.config.js).
document.documentElement.style.setProperty(
  "--bg-movie-image",
  `url("${import.meta.env.BASE_URL}assets/bg-movie-blur.png")`
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
