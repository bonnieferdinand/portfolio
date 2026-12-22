// Prints /cv/ to public/Bonnie-Ferdinand-Akbar-CV.pdf with an installed Edge or Chrome.
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { preview } from "astro";

const browser = [
  process.env.BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));
if (!browser) throw new Error("No Edge or Chrome found. Set BROWSER_PATH.");
if (!existsSync("dist/cv/index.html")) throw new Error("Run `npm run build` first.");

const server = await preview({ server: { port: 4399 }, logLevel: "error" });
const profile = mkdtempSync(join(tmpdir(), "cv-"));
const out = resolve("public/Bonnie-Ferdinand-Akbar-CV.pdf");
rmSync(out, { force: true });
spawn(browser, [
  "--headless=new",
  `--user-data-dir=${profile}`,
  "--no-pdf-header-footer",
  "--virtual-time-budget=5000",
  `--print-to-pdf=${out}`,
  `http://localhost:${server.port}/cv/`,
]);

// Edge's launcher can exit before the PDF is written, so wait for the file and not the process.
const deadline = Date.now() + 30_000;
while (!existsSync(out) && Date.now() < deadline) await sleep(250);
await sleep(500);
await server.stop();
try {
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
} catch {
  // Windows can keep the temp profile locked for a moment; the system clears it later.
}
if (!existsSync(out)) throw new Error("The browser did not write the PDF.");
console.log(`Wrote ${out}`);
process.exit(0);
