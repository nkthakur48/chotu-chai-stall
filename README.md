<p align="center">
  <img src="assets/story/landing-hero.png" alt="Chotu's Chai Stall" width="720">
</p>

<h1 align="center">Chotu's Chai Stall</h1>

<p align="center">
  A 60-minute hands-on workshop: build an AI chatbot that runs fully in the browser.<br>
  <b>No server. No API key. No cost.</b>
</p>

## Run

```
python3 -m http.server 5500
```

Open <http://127.0.0.1:5500/> (landing page) or <http://127.0.0.1:5500/slides.html> (deck).

## The chapters

| | Chapter | File | You build |
|---|---|---|---|
| <img src="assets/story/stall.png" width="80"> | 0. Stall | [`0-stall.html`](exercise/0-stall.html) | Starting point: the bare stall |
| <img src="assets/story/brain.png" width="80"> | 1. Brain | [`1-brain.html`](exercise/1-brain.html) | Load a local LLM, stream answers |
| <img src="assets/story/masala.png" width="80"> | 2. Masala | [`2-masala.html`](exercise/2-masala.html) | A custom persona |
| <img src="assets/story/memory.png" width="80"> | 3. Memory | [`3-memory.html`](exercise/3-memory.html) | Conversation memory |
| <img src="assets/story/counter.png" width="80"> | 4. Counter | [`4-counter.html`](exercise/4-counter.html) | Full chat app; tweak three constants |
| <img src="assets/story/hands.png" width="80"> | 5. Hands | [`5-hands.html`](exercise/5-hands.html) | Tools: cricket, weather, calc |

Start with [`setup-check.html`](exercise/setup-check.html) to confirm your browser can run the model.

## Layout

- `index.html`: attendee landing page
- `slides.html`: Reveal.js deck
- `exercise/`: the chapter files above
- `tools.js`: cricket/weather/calc tools (copied into `5-hands.html`); test with `node tools.test.mjs`
- `check.mjs`: runs every exercise against the real model; `bench.html` + `run-bench.mjs`: tool-calling benchmark
- `speaker-notes.md`, `pre-workshop-guide.md`: facilitator and attendee docs
- `assets/`, `vendor/`: images, Reveal.js, fonts

<p align="center">
  <img src="assets/qr-nishant.png" alt="LinkedIn QR code" width="120"><br>
  <sub>Scan to connect with Nishant Kumar Thakur on LinkedIn</sub>
</p>
