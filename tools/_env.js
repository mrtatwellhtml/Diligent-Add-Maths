/* Shared setup for the browser-based tools: locates Chrome and the test server.
   Override either with an env var:
     DILIGENT_CHROME=<path to chrome.exe>
     DILIGENT_BASE=http://127.0.0.1:8000                                     */
const fs = require("fs");

const CANDIDATES = [
  process.env.DILIGENT_CHROME,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
].filter(Boolean);

function chromePath() {
  const hit = CANDIDATES.find(p => { try { return fs.existsSync(p); } catch (e) { return false; } });
  if (!hit) {
    console.error("Could not find Chrome or Edge. Set DILIGENT_CHROME to the browser executable.");
    process.exit(2);
  }
  return hit;
}

const BASE = process.env.DILIGENT_BASE || "http://127.0.0.1:8000";

/* Every tool clears the service worker before testing: sw.js is cache-first,
   so a stale cache would otherwise hide the changes being tested. */
async function clearServiceWorker(page) {
  await page.evaluate(async () => {
    if (!navigator.serviceWorker) return;
    const rs = await navigator.serviceWorker.getRegistrations();
    await Promise.all(rs.map(r => r.unregister()));
    if (window.caches) for (const k of await caches.keys()) await caches.delete(k);
  });
  await page.reload({ waitUntil: "networkidle0" });
}

async function assertServer() {
  try {
    const res = await fetch(BASE + "/index.html");
    if (!res.ok) throw new Error("status " + res.status);
  } catch (e) {
    console.error(`No server at ${BASE} (${e.message}).\nStart one first:  node tools/serve.js`);
    process.exit(2);
  }
}

module.exports = { chromePath, BASE, clearServiceWorker, assertServer };
