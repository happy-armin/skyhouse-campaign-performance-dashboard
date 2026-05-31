import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/styles.scss";

const root = document.getElementById("root");

// Fail loudly during development if the HTML shell changes unexpectedly.
if (!root) {
  throw new Error("Root element was not found.");
}

createRoot(root).render(<App />);
