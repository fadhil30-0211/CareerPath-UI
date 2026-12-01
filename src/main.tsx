import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@/styles/globals.css";
import App from "@/App";
import { SmoothScroll } from "@/lib/smooth-scroll";
import { ToastProvider } from "@/components/ui";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SmoothScroll>
      <ToastProvider>
        <App />
      </ToastProvider>
    </SmoothScroll>
  </StrictMode>
);