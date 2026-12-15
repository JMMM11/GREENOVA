import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App, PAGE_LOADERS } from "./App";
import { matchPath } from "./i18n/routes";
import { BASE_PATH } from "./lib/site";
import "./styles/index.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter basename={BASE_PATH || undefined}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

if (root.hasChildNodes()) {
  // Página prerenderizada: precarga el código de la ruta y conserva el HTML mientras hidrata.
  const pathname = BASE_PATH && location.pathname.startsWith(`${BASE_PATH}/`)
    ? location.pathname.slice(BASE_PATH.length)
    : location.pathname;
  const page = matchPath(pathname)?.page ?? "notFound";
  PAGE_LOADERS[page]().finally(() => hydrateRoot(root, app));
} else {
  createRoot(root).render(app);
}
