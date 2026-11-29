// stall.js: the page furniture for the exercise files. You don't need to edit it.
// It shows Chotu, your five-stamp chai card and your next quest. On files 1 to 3 it works out which stamps
// your code has earned from what you send to the model. On files 4 and 5 (data-page="4" / "5") it is a slim
// bar above the chat that watches the chat itself. The finished chat pages run fine without this file.
(() => {
  const STAMPS = ["brain", "masala", "memory", "hands", "parcel"];
  const ICON = { brain: "🧠", masala: "🌶️", memory: "📒", hands: "🛠️", parcel: "📦" };
  const page = Number(document.currentScript.dataset.page || 0);  // 0 = files 0-3, else the chapter of a chat page
  const key = "stamps:" + location.pathname;
  const earned = new Set(JSON.parse(sessionStorage.getItem(key) || "[]"));  // survives a reload
  if (page) STAMPS.slice(0, 3).forEach(s => earned.add(s));  // chat pages start with what the earlier files earned
  if (!/^(localhost|127\.0\.0\.1|)$/.test(location.hostname)) earned.add("parcel");  // not on this laptop: it's online

  document.head.insertAdjacentHTML("beforeend", `<style>
    body.nest { font: 17px/1.5 system-ui, sans-serif; color: #1f1b16; background: #f6efe3; max-width: 760px; margin: 0 auto; padding: 1.2em; }
    #nest { display: flex; gap: 1.2em; align-items: center; border: 2px solid #e0d3bf; border-radius: 14px; background: #fff; padding: 1em 1.2em; margin-bottom: 1.2em; }
    #nest-chotu { flex: none; width: 130px; height: 130px; font-size: 84px; line-height: 130px; text-align: center; background: inherit; }
    #nest-chotu img { width: 130px; height: 130px; object-fit: contain; mix-blend-mode: multiply; }
    #nest-chotu.pop { animation: nest-pop .8s; }
    @keyframes nest-pop { 20% { transform: scale(1.2) rotate(-8deg); } 45% { transform: scale(1.25) rotate(8deg); } 70% { transform: scale(.95); } }
    #nest a { color: #8a4a1f; font-weight: 600; }
    #nest-card { display: flex; gap: 6px; padding: 0 0 8px; font: 600 12px ui-monospace, monospace; flex-wrap: wrap; }
    #nest-card span { display: inline-flex; align-items: center; gap: 5px; padding: 2px 10px 2px 6px; border-radius: 6px; border: 2px dashed #cdbda3; color: #9a8d78; }
    #nest-card .st img { width: 24px; height: 24px; object-fit: contain; mix-blend-mode: multiply; display: block; }
    #nest-card span.on { border: 2px solid #8a4a1f; background: #f4a30a; color: #1f1b16; }
    #nest-card span.new { animation: nest-stamp .7s; }
    @keyframes nest-stamp { 0% { transform: scale(2.2) rotate(-12deg); opacity: 0; } 60% { transform: scale(.9); opacity: 1; } 100% { transform: scale(1); } }
    @media (prefers-reduced-motion: reduce) { #nest-chotu.pop, #nest-card span.new { animation: none; } }
    #nest h2 { margin: 0; font-size: 1.1em; } #nest p { margin: .2em 0 .5em; color: #6b6258; }
    #nest .warn { color: #b42318; font-weight: 600; }
    #nest-try { display: flex; flex-wrap: wrap; align-items: center; gap: .3em .4em; }
    #nest-try span { font-size: .85em; color: #6b6258; margin-right: .2em; }
    #nest-try button { font: inherit; font-size: .85em; padding: .2em .8em; border-radius: 999px; border: 2px solid #e0d3bf; background: #fff; color: #1f1b16; cursor: pointer; }
    #nest-try button:hover { border-color: #8a4a1f; }
    #nest-try button.hot { border-color: #f4a30a; background: #fff3d6; }
    body.nest #input { font: inherit; padding: .5em .7em; border: 2px solid #e0d3bf; border-radius: 8px; width: 70%; }
    body.nest #send { font: inherit; font-weight: 600; padding: .5em 1.2em; border: 0; border-radius: 8px; background: #8a4a1f; color: #fff; cursor: pointer; }
    body.nest #send:disabled { opacity: .4; cursor: default; }
    body.nest #status { font: 13px ui-monospace, monospace; color: #6b6258; }
    body.nest #output { white-space: pre-wrap; min-height: 3em; }
    body.nest-chat #nest { margin: 0; border: 0; border-bottom: 2px solid #e0d3bf; border-radius: 0; padding: .5em max(1.2em, calc((100% - 860px) / 2 + 1.2em)); background: #f6efe3; flex: none; font: 15px/1.4 system-ui, sans-serif; color: #1f1b16; }
    body.nest-chat #nest-chotu { width: 76px; height: 76px; font-size: 52px; line-height: 76px; }
    body.nest-chat #nest-chotu img { width: 76px; height: 76px; }
    body.nest-chat #nest h2 { font-size: 1em; } body.nest-chat #nest p { margin: .1em 0 .3em; }
    body.nest-chat #loading, body.nest-chat #app { flex: 1; min-height: 0; }
  </style>`);

  const card = document.createElement("div");
  card.id = "nest-card";
  card.innerHTML = STAMPS.map(s => `<span data-s="${s}"><i class="st" style="font-style:normal">${ICON[s]}</i>${s}</span>`).join("");
  // ponytail: an emoji until the stamp picture exists, then the picture replaces it
  STAMPS.forEach(s => { const img = new Image(); img.alt = ""; img.onload = () => card.querySelector(`[data-s="${s}"] .st`).replaceChildren(img); img.src = `../assets/story/stamp-${s}.png`; });
  const paint = () => card.querySelectorAll("span").forEach(s => s.classList.toggle("on", earned.has(s.dataset.s)));

  const QUESTS = {
    brain: ["Chapter 1 · A brain", "Chotu is asleep. Import WebLLM and load the model: he wakes up when it is ready.", "What is WebGPU?"],
    speak: ["He's awake! Now make him talk.", "Fill in ask(): send the text to the model with stream: true and show the words as they come.", "Give me a chai recipe"],
    masala: ["Chapter 2 · Masala", "He sounds like every chatbot. Put a system message first in messages to give him a personality.", "Who are you?"],
    memory: ["Chapter 3 · Memory", "Tell him your name, then ask for it back. He forgets? Keep a chatHistory array. It works? Now refresh the page and ask again: with sessionStorage he can still know you.", "My name is Rahul.", "Do you remember my name?"],
    done: ["Three stamps. The core loop is yours.", "Next, the counter: open <a href='4-counter.html'>4-counter.html</a>."],
    // chat pages
    "4": ["Chapter 4 · The counter", "Same brain, new window, with the Chai Stall menu on the board. Ask the price of a samosa. Then change a price in MENU at the top of the script, reload, and ask again.", "How much is a samosa?"],
    "5": ["Chapter 5 · Hands", "Order from the menu: tap + or say it. Then ask for your total. Then try something Chotu can't know on his own: a live cricket score or the weather. Watch your code do the work.", "I'll have 2 masala chai and a samosa", "What's my total?", "India ka score kya hai?"],
    "5hands": ["Hands. Four stamps.", "Last stamp: parcel. Save this file as index.html and put it online (Netlify Drop or GitHub Pages)."],
    "5done": ["All five stamps. The stall is open.", "Share your link in the chat."],
  };
  const PILLS = {
    brain: ["What is WebGPU?", "Why is the sky blue?", "Give me a chai recipe"],
    speak: ["Give me a chai recipe", "Write a 100-word story about a chai stall", "What is WebGPU?"],
    masala: ["Who are you?", "Tell me about your day", "Recommend me a snack", "What's your favourite cricket team?"],
    memory: ["My name is Rahul.", "I love masala chai.", "Do you remember my name?", "What do I love?"],
    "4": ["How much is a samosa?", "Recommend me a snack", "What's the cheapest chai?", "Who are you?"],
    "5": ["I'll have 2 masala chai and a samosa", "What's my total?", "Order a vada pav", "India ka score kya hai?", "Weather in Mumbai?"],
  };
  PILLS.done = PILLS.memory; PILLS["5hands"] = PILLS["5"]; PILLS["5done"] = PILLS["5"];

  const panel = document.createElement("div");
  panel.id = "nest";
  panel.innerHTML = `<div id="nest-chotu"></div><div><div id="nest-slot"></div><h2></h2><p></p><div id="nest-try"></div><p class="warn"></p></div>`;
  panel.querySelector("#nest-slot").replaceWith(card);
  document.body.classList.add(page ? "nest-chat" : "nest");
  document.body.prepend(panel);
  const chotu = panel.querySelector("#nest-chotu"), tryEl = panel.querySelector("#nest-try");
  const warn = msg => { panel.querySelector(".warn").textContent = msg; };
  let engineLoaded = false, started = false;
  if (!page) addEventListener("DOMContentLoaded", () => { if (!started) document.getElementById("send").disabled = true; });  // no Send until the brain has loaded

  const state = () => {
    if (page) {
      const key = page === 4 ? "4" : earned.has("parcel") ? "5done" : earned.has("hands") ? "5hands" : "5";
      const art = earned.has("parcel") ? "parcel" : earned.has("hands") ? "hands" : "counter";
      return { emoji: "☕", art, key, quest: QUESTS[key] };
    }
    const n = STAMPS.slice(0, 3).filter(s => earned.has(s)).length;
    const next = STAMPS.find(s => !earned.has(s));
    const key = next === "brain" ? (engineLoaded ? "speak" : "brain") : next === "masala" || next === "memory" ? next : "done";
    return { emoji: ["😴", "☕", "🌶️", "📒"][n], art: ["stall", "brain", "masala", "memory"][n], key, quest: QUESTS[key] };
  };
  const render = () => {
    paint();
    const { emoji, art, key, quest: [title, text, ...hot] } = state();
    chotu.textContent = emoji;  // ponytail: an emoji until the story art exists, then the picture replaces it
    const img = new Image();
    img.onload = () => chotu.replaceChildren(img);
    img.src = `../assets/story/${art}.png`;
    panel.querySelector("h2").textContent = title;
    panel.querySelector("p").innerHTML = text;
    const label = Object.assign(document.createElement("span"), { textContent: "Click one to fill the box:" });
    tryEl.replaceChildren(label, ...[...PILLS[key]].sort((a, b) => hot.includes(b) - hot.includes(a)).map(t => {
      const b = document.createElement("button");
      b.textContent = t;
      if (hot.includes(t)) b.className = "hot";
      b.onclick = () => { const input = document.getElementById("input"); input.value = t; input.focus(); };
      return b;
    }));
  };
  const earn = s => {  // a stamp lands: the card thumps, Chotu does a little dance
    if (earned.has(s)) return;
    earned.add(s);
    sessionStorage.setItem(key, JSON.stringify([...earned]));
    render();
    const pill = card.querySelector(`[data-s="${s}"]`);
    pill.classList.add("new"); chotu.classList.remove("pop"); void chotu.offsetWidth; chotu.classList.add("pop");
  };
  render();

  if (page) {
    // chat pages: their own script drives the chat, so the bar just watches the page
    const msgs = document.getElementById("chat-messages");
    new MutationObserver(list => {
      if (list.some(m => m.target.classList?.contains("tool-call") || [...m.addedNodes].some(n => n.classList?.contains("tool-call")))) earn("hands");
    }).observe(msgs, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  }

  // what your request to the model says about your agent
  const judge = req => {
    const m = req?.messages || [], got = [];
    if (req?.stream) got.push("brain");                    // a streamed reply: he is awake and talking
    if (m[0]?.role === "system") got.push("masala");
    if (m.some(x => x.role === "assistant")) got.push("memory");
    return got;
  };

  window.nest = {
    judge,
    // files 0-3: called from the last line of your script, hands your ask() and your engine to the page
    start(ask, engine) {
      const inputEl = document.getElementById("input"), sendBtn = document.getElementById("send");
      let pending = [];
      started = true; sendBtn.disabled = false;
      if (engine) {
        engineLoaded = true;
        const c = engine.chat.completions, create = c.create.bind(c);
        c.create = req => { pending.push(...judge(req)); return create(req); };
      }
      const send = async text => {
        text = (text || inputEl.value).trim();
        if (!text || sendBtn.disabled) return;
        inputEl.value = text;
        sendBtn.disabled = true;
        try { await ask(text); } finally {
          pending.forEach(earn); pending = [];
          sendBtn.disabled = false; inputEl.value = ""; inputEl.focus();
          render();
        }
      };
      sendBtn.onclick = () => send();
      inputEl.onkeydown = e => { if (e.key === "Enter") send(); };
      render();
    },
  };

  // things that go wrong in a room full of laptops
  addEventListener("error", e => warn("Error: " + e.message + " (F12 opens the console)"));
  addEventListener("unhandledrejection", e => warn("Error: " + (e.reason?.message || e.reason) + " (F12 opens the console)"));
  (async () => {
    if (!navigator.gpu) return warn("This browser has no WebGPU. Check chrome://gpu.");
    const a = await navigator.gpu.requestAdapter();
    if (!a) return warn("WebGPU is on, but no GPU adapter was found. Check chrome://gpu.");
    if (a.info?.isFallbackAdapter ?? a.isFallbackAdapter) warn("WebGPU is running on the CPU (fallback adapter). It will work, slowly.");
    else if (!a.features.has("shader-f16")) warn("Your GPU does not offer shader-f16, which this model build needs. Ask for help.");
  })();
})();
