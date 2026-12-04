import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { registerServiceWorker } from "@/lib/pwa";
ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><HashRouter><App /></HashRouter></React.StrictMode>);
// Offline PWA-lite: registers only in production over http(s) — the
// guard inside registerServiceWorker no-ops on file:// (standalone).
registerServiceWorker();
