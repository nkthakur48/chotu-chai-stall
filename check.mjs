// Runs every exercise file in headless Chrome against the REAL model and checks what a person would see.
// Usage: serve this folder on :5500 (python3 -m http.server 5500), then: node check.mjs
// The first run downloads the model into /tmp/pw-profile; later runs reuse it.
import { createRequire } from "node:module";
const { chromium } = createRequire("/tmp/pw/")("playwright-core");
const BASE = process.env.BASE || "http://127.0.0.1:5500/exercise/";
const ctx = await chromium.launchPersistentContext("/tmp/pw-profile", { channel: "chrome", headless: true, args: ["--enable-unsafe-webgpu", "--enable-features=WebGPU", "--use-angle=metal"] });
let failed = 0;
const check = (name, ok, detail = "") => { console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  — " + String(detail).replace(/\s+/g, " ").slice(0, 160) : ""}`); if (!ok) failed++; };
const stamps = (p) => p.$$eval("#nest-card .on", (n) => n.map((s) => s.dataset.s));

async function open(file) {
  const p = await ctx.newPage(), errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(BASE + file);
  return { p, errs };
}
// plain pages (0-3): type, press Send, wait until Send is enabled again
async function say(p, text) {
  await p.waitForFunction(() => !document.getElementById("send").disabled, null, { timeout: 600000 });
  await p.fill("#input", text); await p.click("#send");
  await p.waitForTimeout(300);
  await p.waitForFunction(() => !document.getElementById("send").disabled, null, { timeout: 120000 });
  return p.textContent("#output");
}
// chat pages (4-5): wait for the app, send, wait until the input is enabled again
async function chat(p, text) {
  await p.waitForFunction(() => getComputedStyle(document.getElementById("app")).display !== "none", null, { timeout: 600000 });
  await p.fill("#input", text); await p.click("#send");
  await p.waitForTimeout(300);
  await p.waitForFunction(() => !document.getElementById("input").disabled, null, { timeout: 120000 });
}
const bubbles = (p, cls) => p.$$eval(`.message.${cls}`, (n) => n.map((x) => x.textContent));

{ // 0-stall: nothing wired yet
  const { p, errs } = await open("0-stall.html");
  check("0-stall: loads without errors, no stamps", errs.length === 0 && (await stamps(p)).length === 0, errs[0]);
  check("0-stall: Chotu bar visible", await p.isVisible("#nest-chotu"));
  await p.close();
}
{ // 1-brain
  const { p, errs } = await open("1-brain.html");
  const out = await say(p, "Give me a chai recipe");
  check("1-brain: model replies", out.length > 20, out);
  check("1-brain: brain stamp earned", (await stamps(p)).includes("brain"), await stamps(p));
  check("1-brain: no page errors", errs.length === 0, errs[0]);
  await p.close();
}
{ // 2-masala
  const { p } = await open("2-masala.html");
  const out = await say(p, "Who are you?");
  check("2-masala: speaks as Chotu", /chotu/i.test(out), out);
  check("2-masala: masala stamp earned", (await stamps(p)).includes("masala"), await stamps(p));
  await p.close();
}
{ // 3-memory
  const { p } = await open("3-memory.html");
  await say(p, "My name is Rahul.");
  const out = await say(p, "Do you remember my name?");
  check("3-memory: remembers the name", /rahul/i.test(out), out);
  check("3-memory: memory stamp earned", (await stamps(p)).includes("memory"), await stamps(p));
  await p.reload();
  const again = await say(p, "Do you remember my name?");
  check("3-memory: still remembers after a page refresh", /rahul/i.test(again), again);
  await p.close();
}
{ // 4-counter
  const { p, errs } = await open("4-counter.html");
  await p.waitForFunction(() => getComputedStyle(document.getElementById("app")).display !== "none", null, { timeout: 600000 });
  check("4-counter: the menu board is on landing, with rupee prices", (await p.$$(".message.menu .menu-item")).length === 9 && /₹15/.test(await p.textContent(".message.menu")), await p.textContent(".message.menu"));
  await chat(p, "show menu");
  check("4-counter: typing 'show menu' draws the board again", (await p.$$(".message.menu")).length === 2 && (await bubbles(p, "assistant")).length === 0);
  await chat(p, "How much is a samosa?");
  const price = (await bubbles(p, "assistant")).at(-1) || "";
  check("4-counter: Chotu quotes the menu price (₹20)", /20/.test(price), price);
  await chat(p, "What's my total bill now?");
  const ask4 = (await bubbles(p, "assistant")).at(-1) || "";
  check("4-counter: a bill is left for the next chapter, with no made-up total", /job for a tool/i.test(ask4) && !/₹\s*\d{2,3}/.test(ask4), ask4);
  await p.click("#clear-btn");
  await chat(p, "Hello!");
  const a = await bubbles(p, "assistant");
  check("4-counter: assistant bubble appears", a.length === 1 && a[0].length > 5, a[0]);
  check("4-counter: three stamps pre-lit", (await stamps(p)).join() === "brain,masala,memory", await stamps(p));
  await p.reload();
  await p.waitForFunction(() => getComputedStyle(document.getElementById("app")).display !== "none", null, { timeout: 600000 });
  check("4-counter: chat is redrawn after a refresh", (await bubbles(p, "user")).join() === "Hello!" && (await bubbles(p, "assistant")).length === 1, (await bubbles(p, "user")).join());
  await p.click("#clear-btn"); await p.reload();
  await p.waitForFunction(() => getComputedStyle(document.getElementById("app")).display !== "none", null, { timeout: 600000 });
  check("4-counter: Clear Chat also clears the saved chat", (await bubbles(p, "user")).length === 0 && (await bubbles(p, "assistant")).length === 0);
  check("4-counter: no page errors", errs.length === 0, errs[0]);
  await p.close();
}
{ // 5-hands
  const { p, errs } = await open("5-hands.html");
  await p.waitForFunction(() => getComputedStyle(document.getElementById("app")).display !== "none", null, { timeout: 600000 });
  check("5-hands: the menu board is on landing, with rupee prices and 2 tappable questions", (await p.$$(".message.menu .menu-item")).length === 9 && (await p.$$(".message.menu .menu-ask button")).length === 2 && /₹20/.test(await p.textContent(".message.menu")), await p.textContent(".message.menu"));
  await chat(p, "show menu");
  check("5-hands: typing 'show menu' shows the board again, with no tool call", (await p.$$(".message.menu")).length === 2 && (await p.textContent("#tool-count")) === "0 tool calls", await p.textContent("#tool-count"));
  for (const q of ["What's my total bill now?", "Please add up my bill."]) {
    await chat(p, q);
    const reply = (await bubbles(p, "assistant")).at(-1) || "";
    check(`5-hands: "${q}" says nothing is ordered yet, with no tool call and no made-up total`, /haven.t ordered/i.test(reply) && !/₹\s*\d{2,3}/.test(reply) && (await p.textContent("#tool-count")) === "0 tool calls", reply);
  }
  await p.click(".message.menu .menu-ask button:nth-child(1)");   // "How much is a samosa?"
  await p.waitForTimeout(300);
  await p.waitForFunction(() => !document.getElementById("input").disabled, null, { timeout: 120000 });
  const samosa = (await bubbles(p, "assistant")).at(-1) || "";
  check("5-hands: a price question is answered from the menu, with no tool", /20/.test(samosa) && (await p.textContent("#tool-count")) === "0 tool calls", samosa);
  const bar = () => p.textContent("#order-bar");
  await p.click(".message.menu .menu-ask button:nth-child(2)");   // "I'll have 2 masala chai and a samosa": an order
  await p.waitForTimeout(300);
  await p.waitForFunction(() => !document.getElementById("input").disabled, null, { timeout: 120000 });
  check("5-hands: the order chip adds 2 masala chai and a samosa (₹50)", /2 × Masala chai/.test(await bar()) && /1 × Samosa/.test(await bar()) && /₹50/.test(await bar()), await bar());
  await p.click("#order-bar .order-act:has-text('Clear')");   // start the next checks from an empty order
  await chat(p, "Total for 3 masala chai and 2 samosa?");
  const billLog = await p.textContent("#tool-list");
  const receipt = (await bubbles(p, "card")).at(-1) || "";
  check("5-hands: a one-off bill from menu names uses the bill tool and totals ₹85", /TOOL bill/.test(billLog) && /Total ₹85/.test(receipt), receipt);
  check("5-hands: a one-off bill does not change the order", !(await p.isVisible("#order-bar")));
  for (const [q, want, note] of [
    ["I had two cutting chai and a pakoda, what do I owe?", /Total ₹50/, "number words"],
    ["Total for a samosa and a vada pav?", /Total ₹45/, "'a' means 1"],
    ["Total for 2 pizza and 1 samosa?", /Total ₹20[\s\S]*Not on the menu: pizza/, "an item that is not on the menu"],
  ]) {
    await chat(p, q);
    const r = (await bubbles(p, "card")).at(-1) || "";
    check(`5-hands: bill with ${note}`, want.test(r), r);
  }
  // ---- the running order (your screenshot: "Order Masala chai", then "that\'s it. What\'s y total?") ----
  await chat(p, "Order Masala chai");
  check("5-hands: 'Order Masala chai' is recorded in the order bar", /1 × Masala chai/.test(await bar()) && /₹15/.test(await bar()), await bar());
  await chat(p, "that's it. What's y total?");
  const total1 = (await bubbles(p, "card")).at(-1) || "";
  check("5-hands: 'what's y total?' totals the running order (₹15)", /Total ₹15/.test(total1), total1);
  await p.locator('.message.menu .menu-item:has-text("Samosa") .add').first().click();
  check("5-hands: tapping + on the menu adds to the order", /1 × Samosa/.test(await bar()) && /₹35/.test(await bar()), await bar());
  await chat(p, "Order a vada pav");
  check("5-hands: 'Order a vada pav' adds one more item", /1 × Vada pav/.test(await bar()) && /₹60/.test(await bar()), await bar());
  await chat(p, "What did I order?");
  const mine = (await bubbles(p, "card")).at(-1) || "";
  check("5-hands: 'What did I order?' lists the whole order", /Masala chai/.test(mine) && /Samosa/.test(mine) && /Vada pav/.test(mine) && /Total ₹60/.test(mine), mine);
  await p.locator('#order-bar .order-chip:has-text("Vada pav") button').click();
  check("5-hands: the − button takes an item off the order", !/Vada pav/.test(await bar()) && /₹35/.test(await bar()), await bar());
  await chat(p, "India ka score kya hai?");
  let log = await p.textContent("#tool-list");
  check("5-hands: cricket tool called and logged", /TOOL cricket/.test(log) && /Status:/.test(log), log);
  check("5-hands: cricket shows a scorecard", (await bubbles(p, "card")).some((t) => /Status:/.test(t)), (await bubbles(p, "card")).at(-1));
  check("5-hands: hands stamp earned", (await stamps(p)).includes("hands"), await stamps(p));
  await chat(p, "What is 12 times 12?");
  log = await p.textContent("#tool-list");
  check("5-hands: the calculator still works for plain sums (12 x 12 = 144)", /= 144/.test(log), log);
  await chat(p, "Weather in Mumbai?");
  check("5-hands: weather tool called", /TOOL weather/.test(await p.textContent("#tool-list")));
  await chat(p, "My name is Rahul.");
  await chat(p, "Do you remember my name?");
  check("5-hands: still remembers the name after tool calls", /rahul/i.test((await bubbles(p, "assistant")).at(-1)), (await bubbles(p, "assistant")).at(-1));
  const before = (await p.$$(".message.tool-call")).length;
  await chat(p, "Tell me a short joke about chai.");
  check("5-hands: a joke calls no tool", (await p.$$(".message.tool-call")).length === before);
  await chat(p, "Tell me about the history of chai.");
  check("5-hands: 'history of chai' is not turned into a cricket or other tool call", (await p.$$(".message.tool-call")).length === before && !/cricket "history"/.test(await p.textContent("#tool-list")), await p.textContent("#tool-list"));
  const last = (await bubbles(p, "assistant")).at(-1);
  await p.reload();
  await p.waitForFunction(() => getComputedStyle(document.getElementById("app")).display !== "none", null, { timeout: 600000 });
  check("5-hands: the order survives a refresh", /Masala chai/.test(await bar()) && /Samosa/.test(await bar()) && /₹35/.test(await bar()), await bar());
  check("5-hands: no landing menu after a refresh with history, and the Menu button brings it back", (await p.$$(".message.menu")).length === 0 && (await p.click("#menu-btn"), (await p.$$(".message.menu")).length === 1));
  check("5-hands: chat is redrawn after a refresh", (await bubbles(p, "user")).includes("My name is Rahul."), (await bubbles(p, "user")).join(" | "));
  await chat(p, "Do you remember my name?");
  check("5-hands: still remembers the name after a refresh", /rahul/i.test((await bubbles(p, "assistant")).at(-1)), (await bubbles(p, "assistant")).at(-1));
  await p.click("#order-bar .order-act:has-text('Clear')");
  check("5-hands: Clear empties the order bar", !(await p.isVisible("#order-bar")));
  await chat(p, "What's my total?");
  check("5-hands: with nothing ordered, 'what's my total?' says so", /haven.t ordered/i.test((await bubbles(p, "assistant")).at(-1) || ""), (await bubbles(p, "assistant")).at(-1));
  check("5-hands: no raw [TOOL marker in any bubble", !(await bubbles(p, "assistant")).some((t) => /TOOL/.test(t)), last);
  check("5-hands: no page errors", errs.length === 0, errs[0]);
  await p.close();
}
console.log(failed ? `\n${failed} check(s) FAILED` : "\nall checks passed");
await ctx.close(); process.exit(failed ? 1 : 0);
