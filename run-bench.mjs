// Usage: node run-bench.mjs [modelId]  — expects this folder served on :5500, opens bench.html in Chrome, prints results.
import { createRequire } from "node:module";
const { chromium } = createRequire("/tmp/pw/")("playwright-core");
const model = process.argv[2] || "LFM2.5-350M-q4f16_1-MLC";
const URL_BASE = process.env.BASE || "http://127.0.0.1:5500"; // serve this folder: python3 -m http.server 5500
const ctx = await chromium.launchPersistentContext("/tmp/pw-profile", { channel: "chrome", headless: true, args: ["--enable-unsafe-webgpu", "--enable-features=WebGPU", "--use-angle=metal"] });
const page = await ctx.newPage();
page.on("pageerror", (e) => console.log("PAGEERROR", e.message));
page.on("console", (m) => /error/i.test(m.type()) && console.log("console:", m.text().slice(0, 200)));
await page.goto(`${URL_BASE}/bench.html?model=${model}`);
console.log("webgpu:", await page.evaluate(async () => !!navigator.gpu && !!(await navigator.gpu.requestAdapter())));
await page.waitForFunction(() => window.__result, null, { timeout: 600000 });
const R = await page.evaluate(() => window.__result);
console.log(`\nMODEL ${R.model}  load ${R.loadSec}s`);
for (const r of R.rows) console.log(`\n${r.callOk ? "PASS" : "FAIL"} [want ${r.want} got ${r.got}] ${r.tps} tok/s\n  Q: ${r.q}\n  A: ${r.raw}${r.tool ? `\n  TOOL: ${r.tool}\n  FINAL: ${r.final}` : ""}`);
console.log(`\nPERSONA: ${R.persona.hi}\nMEMORY (${R.persona.nameOk ? "PASS" : "FAIL"}): ${R.persona.name}`);
console.log(`\ntool-call accuracy: ${R.rows.filter((r) => r.callOk).length}/${R.rows.length}`);
await ctx.close();
