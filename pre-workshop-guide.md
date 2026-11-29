# Before the session: get Chotu's stall ready

Do this once, on good wifi, **before** the webinar. It takes about 10 minutes, most of it one 700 MB download. After that Chotu works with the wifi off.

## What you need

1. A laptop with **Google Chrome** (or Microsoft Edge), up to date
2. A code editor. **VS Code** is easiest: https://code.visualstudio.com
3. The workshop folder (a few small files)
4. About **1 GB of free disk space** for the model, which your browser stores
5. On the day: your charger. A phone hotspot is a good backup network.

## Checklist

- ☐ Chrome shows **WebGPU: Hardware accelerated** at `chrome://gpu`
- ☐ VS Code and the **Live Server** extension installed
- ☐ Workshop folder downloaded and opened in VS Code
- ☐ `exercise/setup-check.html` shows **"✅ Model already downloaded in this browser"**

---

## Step 1: Check WebGPU

1. Open Chrome and go to `chrome://gpu`.
2. Look for **WebGPU: Hardware accelerated**.
3. If it isn't there, update Chrome and check again. Try Edge if Chrome still says no.

> **Linux?** Chrome often has WebGPU off. Open `chrome://flags`, enable **Unsafe WebGPU Support** and **Vulkan**, relaunch, then recheck `chrome://gpu`.

> **No WebGPU at all?** Don't worry. Join anyway and follow on the presenter's screen.

## Step 2: Install VS Code and Live Server

1. Install VS Code from https://code.visualstudio.com.
2. Open it, go to Extensions (`Ctrl+Shift+X` / `Cmd+Shift+X`), search for **Live Server** by Ritwick Dey and install it.

## Step 3: Get the workshop folder

Download the folder from the link the organisers send you (**Code → Download ZIP** on GitHub, then unzip). Open it in VS Code with **File → Open Folder**.

## Step 4: Start the server and warm the model

Easiest: right-click `index.html` in VS Code and choose **Open with Live Server**. That landing page has the same steps and a link to every file.

The model only loads from `http://`, not from a file you double-click.

1. In VS Code, right-click `exercise/setup-check.html` and choose **Open with Live Server**. (No Live Server? In a terminal inside the folder run `python3 -m http.server 5500`, then open `http://127.0.0.1:5500/exercise/setup-check.html`.)
2. The page checks your WebGPU, GPU features and free storage. You want green ticks.
3. It also tells you whether the model is already downloaded. If not, press **Warm the kettle** and wait.

**What you'll see while it downloads:** a striped bar and a timer. For the first minute or two the bar may not move: the first file is 67 MB and the page only learns progress when a file finishes. That is normal. Once the first file lands the bar fills.

4. When it says **"✅ Chotu loaded in N s. You can turn the wifi off now."** you are done.

5. **Open each file you plan to use once while online** (`1-brain.html` to `5-hands.html`). The model is cached after step 4, but each page's code also comes from a CDN, and the browser keeps that only after one visit. After that you can turn the wifi off and even reload the page. The cricket and weather tools still need the internet, and Chotu will say so when he can't reach them.

> **Use the same address in the session.** The browser keeps the model per address, so `localhost:5500` and `127.0.0.1:5500` are separate downloads. Pick one and stick to it. If Live Server opens `127.0.0.1:5500`, use that for every file.

## If something is red

| You see | Try |
|---|---|
| No WebGPU | Update Chrome, or try Edge. Check `chrome://gpu`. |
| WebGPU on, but no GPU found | Check `chrome://gpu`. Laptops with hybrid graphics: plug in power and try again. |
| "No shader-f16" | Your GPU can't run this model build. Join and follow the presenter's screen. |
| Storage low | Free up about 1 GB and reload. |
| Download is stuck or very slow | Move to better wifi or a hotspot. You can press the button again: files already downloaded are kept. |
| Want to start over | On `setup-check.html`, press **Forget the model**, then **Warm the kettle**. |

## On the day

Have `exercise/setup-check.html` open and showing ✅ before we start. We begin with the wifi off.
