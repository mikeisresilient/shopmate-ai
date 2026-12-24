
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AiConnect } from "@tensorpass/aiconnect";
import { AiConnectProvider } from "@tensorpass/aiconnect-react";
import "@tensorpass/aiconnect-react/styles.css";
import "./index.css";
import App from "./App";

const siteKey = import.meta.env.VITE_TENSORPASS_SITE_KEY;

if (!siteKey) {
  throw new Error("Missing VITE_TENSORPASS_SITE_KEY environment variable");
}

const client = new AiConnect({ siteKey });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AiConnectProvider client={client} locale="en">
      <App />
    </AiConnectProvider>
  </StrictMode>
);
