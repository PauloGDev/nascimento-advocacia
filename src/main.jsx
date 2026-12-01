import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import { applyBrand } from "./core/theme/applyBrand";
import { appConfig } from "./config/app.config";
import "./styles/index.css";

applyBrand(appConfig.brand);

const container = document.getElementById("root");
const app = <StrictMode><App /></StrictMode>;

// Em produção o HTML já chega pré-renderizado (scripts/prerender.mjs) e é hidratado.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
