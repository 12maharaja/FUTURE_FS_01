import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./assets/css/Hero.css";
import "./assets/css/About.css";
import "./assets/css/Contact.css";
import "./assets/css/Projects.css";
import "./assets/css/Skills.css";
import "./assets/css/Footer.css";
import "bootstrap/dist/css/bootstrap.min.css";

import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
