import { createRoot } from "react-dom/client";
import { register } from "./application/register.ts";
import { browser } from "./infrastructure/browser.ts";
import { App } from "./ui/App";
import "./ui/style.css";
const app = register(
  browser,
  () => new Date(),
  () => crypto.randomUUID(),
);
createRoot(document.getElementById("root")!).render(<App app={app} />);
