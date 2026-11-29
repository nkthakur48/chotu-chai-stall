# Speaker notes: Chotu's Chai Stall (60 minutes)

Slide numbers match the counter in `slides.html`. Chapter cards carry a clock mark: where you should be on the wall clock when that chapter starts.

| Clock | Slides | Block | Talk | Audience types/does |
|---|---|---|---|---|
| 0:00 | 1–5 | The rush, the Wi-Fi demo, the meter | 5 min | 👍 in chat, hands up |
| 0:05 | 6–7 | Stamp card, set up the stall | 5 min | open `setup-check.html`, wait for ✅ |
| **0:10** | 8–10 | 🧠 Brain | 10 min | run `1-brain.html`, ask, paste funniest answer |
| **0:20** | 11–13 | 🌶️ Masala | 8 min | write a persona, pair swap |
| **0:28** | 14–17 | 📒 Memory | 5 min | test it, then read the array |
| 0:33 | 18 | The counter | 5 min | `4-counter.html`, edit three constants |
| **0:38** | 19–25 | 🛠️ Hands | 12 min | try the pills, break Chotu |
| **0:50** | 26–28 | 📦 Parcel | 7 min | deploy, paste URL |
| 0:57 | 29–31 | Close | 3 min | recap, Q&A |

Rule: never more than ~3 minutes of talking before someone types something.

**If you run over, cut in this order:** the pair game on slide 12, the "break Chotu" game (slide 24), slide 13 (wording lesson), slide 31. Never cut the Wi-Fi-off demo or the hands chapter.

## Before you go live (30 minutes before)

1. Share `index.html` (the landing page) as the one link attendees need. Serve the `codebasics` folder on one address (Live Server or `python3 -m http.server 5500`). **Use the same address for everything**: the model is cached per address, so `localhost` and `127.0.0.1` are two separate downloads.
2. Open `exercise/setup-check.html`. It must say **"✅ Model already downloaded in this browser."** If not, press *Warm the kettle* now (about 700 MB). Then press *Check that it loads* to be sure.
3. Open three tabs, already loaded: `exercise/1-brain.html`, `exercise/4-counter.html`, `exercise/5-hands.html`. Let each reach the chat screen. These are your demo tabs: the Wi-Fi demo must not trigger a download.
4. Run `node check.mjs` once. 21 of 22 is normal: the memory test can flake (see below).
5. Record a 60-second screen capture of slides 4 and 23 working. If a live demo dies, play it and move on.
6. Art: drop the generated PNGs into `assets/story/` (prompts in `assets/story/README.md`) and run `sips -Z 1024 *.png` there. Pictures that exist replace their emoji on slides and exercise pages; missing ones just keep the emoji. Reload every demo tab afterwards.
7. The footer and slide 31 say `github.com/nkthakur48/chotu-chai-stall`. Push the contents of this folder as that repo's root (so `index.html` and `slides.html` sit at the top) before the session.
8. Phone on the hotspot as a backup network.

## 1. Title (~0.5 min)
One breath: who you are, "today you don't watch a talk, you build an AI that works when the Wi-Fi doesn't". Point at the 5 stamps in the corner later.

## 2. About me (~0.5 min)
Name and what you do, in one breath. Five clicks, each one a line from your own CFP bio: 15 years in the industry, the WebGPU / WebLLM / ONNX Runtime Web / MCP stack, Deakin MS and the patent, the speaker, facilitator and judge line, then "ask anything in the chat as we go" (the permission-to-type line). Don't read them out: say "the short version is browser AI, and I've taught it a few times" and move on. The QR code is your LinkedIn: leave it up for a few seconds. The photo and QR come from your earlier duck workshop files; the bio lines are from your CFP submissions in `temp-sessions`.

## 3. The rush (~1.5 min)
Set the story: the Chai Stall, 6 pm, cloud bot, tower drops, queue leaves. Ask for 👍 in the chat. Read a couple of replies out loud. This is the warm-up for typing in chat.

## 4. Wi-Fi off, Chotu keeps answering (~2 min)
**LIVE.** Switch to the already-loaded `5-hands.html` tab. Turn Wi-Fi off where the camera sees it. Ask "Give me a chai recipe." Say the three lines on the slide. **Do not reload the tab with the Wi-Fi off** unless you opened it once online: the page's code comes from a CDN and the browser cache serves it only after a first visit (I tested a fresh page load with the network cut and it worked after one online visit). Optional bonus: ask for the weather offline. The weather tool needs the internet, so Chotu says "Couldn't reach the weather service. Are you offline?" instead of inventing a forecast. That is a nice honest point: **the brain is local, the tools need the net.**

## 5. The meter (~1 min)
One click per card, hands up each time. The third (the cloud) lands hardest for this audience: prompts are data. End on "Chotu has none of the three."

## 6. The stamp card (~1 min)
Five clicks, one sentence each. Say out loud that the same card shows on their page and lights up from their own code. Don't explain any of it yet.

## 7. Set up the stall (~4 min)
They open `exercise/setup-check.html`, check the green rows, and press *Warm the kettle*. **The first file is 67 MB and nothing moves for a while on slow wifi**: the page shows a striped bar and a ticking timer. Tell them: "the stripes are normal, the bar starts after the first file".
- Anyone with a red row (no WebGPU): stay with your screen. They can still follow along and type later on a different machine.
- Remind: same address for every file.
- This is the longest wait of the session. If the room is slow, move to slide 8 and let them finish in the background.

## 8–10. Brain (10 min, starts 0:10)
- Slide 9: read the two lines of code out loud. "Next time it works offline" is the promise from slide 4.
- Slide 10: live-type `stream: true` in `0-stall.html` → `1-brain.html` (or open `1-brain.html` and walk the diff). Ask for a 200-word story: they see words streaming. **Stamp 🧠 lands on their page.**
- Ask for the funniest answer in chat.

## 11–13. Masala (8 min, starts 0:20)
- Slide 12: have them change the sentence in `2-masala.html`. Pair game: swap screens, ask 3 questions, guess the persona. Use breakout rooms if you have them; otherwise chat: "post your persona, I'll read three".
- Slide 13: a real finding from building the workshop. An earlier prompt named two people: Chotu and the stall owner. Asked "who are you?", he said Chiuto, Chatu or the owner's name: right 1 time in 6. With only Chotu named it was right 10 out of 10 (I re-measured with the final wording). The lesson: one name per prompt for a small model. Cut this slide if you're behind.

## 14–17. Memory (5 min, starts 0:28)
- Slide 15: have everyone introduce themselves in `2-masala.html` then ask "Do you remember my name?" They see him forget. Then slide 16: three highlighted lines.
- **Known flake:** a 1.2B model sometimes answers "My name is Chotu" instead of your name. **Ask "Do you remember my name?"**, not "What's my name?" ("my name" is ambiguous to a small model). Measured with the final prompts, 12 tries each: in plain chat 12/12 against 9/12; right after a tool call 11/12 for both. So expect roughly 1 miss in 12 at worst. If he slips, say "small model, ask again" and move on. Do the memory and refresh demo in `3-memory.html` (no tools in the way). Rehearse the refresh beat 3 times before you go live.
- Slide 16's last line: nothing is stored in the model. You resend the whole conversation.
- **Slide 17, the refresh beat:** they add the 4 `sessionStorage` lines to `3-memory.html`, tell him their name, **refresh the page**, ask "Do you remember my name?" He still knows. Do it in the same tab (a link opened in a new tab starts empty). Closing the tab clears it, so say "even after a refresh", not "forever". The system message is not saved, so persona edits still take effect; the last 20 messages are kept so the 4096-token context can't overflow. `4-counter.html` and `5-hands.html` do the same and redraw the saved bubbles; Clear Chat clears the saved chat too. If you want a clean stage start, close the tab, open a new one.

## 18. The counter (5 min, starts 0:33)
`4-counter.html`: the Chai Stall **menu board** is on the page (drawn from a `MENU` object at the top of the script, with rupee prices). They ask "How much is a samosa?" and he answers ₹20 from the menu. Then they **change a price** in `MENU`, reload, and ask again: he follows. This is the "your data, your prompt" beat. Optional contrast (if there's time): delete the menu line from his prompt (the `+ menuForPrompt()` part of `SYSTEM_PROMPT`) and ask again: he invents a price ("typically 40 to 60 rupees"). I measured it: without the menu he got prices right 2 times in 5 for the samosa and 0 in 5 for the ginger chai; with the menu, 6 out of 6 for both. Then `AGENT_NAME` and `WELCOME_MESSAGE`. No CSS typing.

## 19–25. Hands (12 min, starts 0:38)
- Slide 20: have everyone ask the **plain** `4-counter.html` Chotu "What's the weather in Mumbai right now?" It answers confidently ("sunny with a light breeze"): made up. Then ask for the India score: he promises to find out, and can't. This is the key "aha". (We tested this: he does not invent a cricket score, he babbles or promises. The weather is the confident lie.)
- Slide 21: the loop diagram, one click per step. Say: "the model never touches the internet, it writes a line of text".
- Slide 22: read the calculator. It's the shortest tool. Point out the number-only check: **a tool that runs `Function()` must refuse anything that isn't arithmetic.** The twist for menu bills: the model only *reads* the order and `bill()` does the prices and sums, so the example on the slide is `calc` for plain sums (12 × 12) and `bill` is shown live in the tool log.
- Slide 23: everyone opens `5-hands.html` and taps the questions on **Chotu's menu** (it shows on landing; typing "menu" or "help", or the Menu button, brings it back, and it is answered by the page, not the model). Show the tool log on the right. **Stamp 🛠️ lands.** Why a menu: when someone typed "show menu" before there was one, the model guessed `cricket` with no team and dumped three random matches. The menu also travels with the deployed single file, which the workshop bar's pills don't.
  **The running order (good to show live):** order the way a customer would. Tap **+** on the menu, or type "Order Masala chai" or "I'll have 2 samosa and a vada pav". The bar above the chat tracks it (− takes one off, Show bill, Clear). Then "that's it, what's my total?" or "What did I order?" and Chotu answers from the order, with **no model call**, so the total is always right. The order survives a refresh and Clear Chat clears it. Only the *reading* of the sentence uses the model; the bar, the prices and the sums are your code. Two phrasings to know: a quote ("Total for 3 masala chai and 2 samosa?") is a one-off and does **not** change the order; and "I'll have 2 samosa, total?" adds them and then bills.
  **Bills (good to show live):** ask "What's my total bill now?" with nothing ordered. Chotu answers "What did you order?" and does not make up a total (an earlier version added up the whole menu and said ₹145). Then order: "Total for 3 masala chai and 2 samosa?" or "I had two cutting chai and a pakoda, what do I owe?". The model only **reads** the order; the `bill` function prices it from `MENU` and prints a receipt, and it flags anything not on the menu ("2 pizza" → "Not on the menu: pizza"). Why not let the model add it up? Measured: it said ₹60 for a ₹50 order. Plain sums ("What is 12 times 12?") still use the `calc` tool.
  **The rule behind it, worth saying out loud:** the model proposes, your code checks. A tool call is only honoured if the customer's message is really about that tool (cricket needs score/match words, weather needs weather words, calc needs numbers or a menu item). Without that check, "tell me about the history of chai" became a cricket lookup.
- Slide 24: break Chotu for 3 minutes. What I saw when I tried: a made-up place ("Nowhereville") gets "The weather result is not available"; "Atlantis" returns real weather because the geocoder finds a real town of that name; two questions at once ("weather in Delhi and the India score") gets only the weather; the wifi off makes weather and cricket say they can't reach the service; Hinglish questions work for tools but his own Hinglish replies are garbled. Don't promise more than that.
- Slide 25: the lesson. When we let the 1.2B model rewrite the cricket status, it said India was leading when New Zealand were. So cricket is a card: the live text goes straight to the screen. "The model decides which tool; your code owns the facts."

**If live data fails** (ESPN or Open-Meteo down, or you're offline): Chotu shows "Couldn't reach the … service. Are you offline?". He does not invent an answer: the page shows that message without asking the model. Switch to the screen recording of slide 23.

## 26–28. Parcel (7 min, starts 0:50)
- Slide 27: save `5-hands.html` as `index.html` in a new folder. Drag onto `app.netlify.com/drop` (fastest) or push to GitHub Pages. I tested that the one file works standalone: three tool calls, no errors. The only 404s are the optional header image and `stall.js`.
- First visit to the deployed page downloads the model (about 700 MB). Tell them to open it on their own laptop, not their phone.
- Slide 28: paste URLs in chat, open 2 or 3 live.

## 29–31. Close (3 min, starts 0:57)
- Slide 29: turn Wi-Fi off once more on a loaded tab, ask for a chai recipe. "The tower still drops. The Chai Stall still works."
- Slide 30: tick the five outcomes aloud.
- Slide 31: three ways to carry on. Mention `speechSynthesis` for a voice: it's one line and I haven't built it into the exercises.

## Facts to have ready for Q&A

- **Model:** LFM2.5-1.2B-Instruct, 4-bit (q4f16_1), about 663 MB download, about 1 GB of GPU memory, from `huggingface.co/mlc-ai`.
- **Why it can run offline:** WebLLM caches the weights in the browser's Cache API, per address.
- **Why not a bigger model?** A 3B model is about twice the download and I didn't measure it as clearly better. The 350M model (about 200 MB) picked the wrong tool 3 times in 8; Qwen2.5-0.5B (290 MB) chose tools well but wrote wrong answers.
- **Tool data:** cricket from ESPN's public scoreboard (unofficial, no key, can change), weather from Open-Meteo (no key).
- **Hinglish:** the model's own Hinglish replies are unreliable. Questions in Hinglish work for tool calls.
- **Browsers:** Chrome and Edge with WebGPU. Not Safari or Firefox for this build.

- **Price questions slip about 1 time in 16.** I measured 34 of 36 correct for "How much is a samosa / ginger chai / vada pav?". The misses were a neighbouring item or the "cheapest chai" line leaking in. If he does it live, say "small model" and ask again.

- **Homework: a fourth tool (slide 31).** It takes three edits in `5-hands.html`: a function that returns text, one entry in `TOOLS`, and one example in `SHOTS`. I tested it with a `time` tool (`What time is it?` gave "The time is 12:29:50 am") and cricket, weather, orders and totals were unaffected. A tool does not need a `GROUNDED` entry; add one only if you want the page to refuse the call unless the customer's words match.
