import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { router } from "./router/router.tsx";
import { RouterProvider } from "react-router";
import { BreadcrumbsProvider } from "./contexts/breadcrumbsContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BreadcrumbsProvider>
      <RouterProvider router={router} />
    </BreadcrumbsProvider>
  </StrictMode>
);
