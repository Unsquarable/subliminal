# Subliminal — Finetuning & Tester Guide

This guide explains how to download, run, and finetune **Subliminal** locally using the **Episodes Finetuning Studio** (`/episodes`), and how to save and share versioned parameter configurations (`src/config/oracleParams.json`).

---

## 1. What You Are Finetuning

Subliminal interprets **non-verbal communication** across two channels:

- **Aware (Intentional)**: looking back into the Oracle eye after reading, deliberate nods/shakes, intentional gaze dwell on cards, and sustained hand gestures (thumbs up/down, open palm).
- **Unaware (Autonomic & Subconscious)**: pupil dilation, breathing/blink patterns, micro-expressions, and reactive movements (scanning the screen, resting chin on hand while thinking, touching the face, sudden palm raises, expressive hand bursts).

Instead of forcing testers to sit through full AI conversations to tune one timer or threshold, the **Episodes Finetuning Studio** breaks the experience into **6 isolated, replayable episodes** with live telemetry and scoped sliders.

---

## 2. Downloading & Running Locally

### Prerequisites
- **Node.js** v18 or newer ([nodejs.org](https://nodejs.org))
- **Git**
- A desktop browser with a working webcam (**Google Chrome** or **Microsoft Edge** recommended for WebGPU support)

### Step-by-Step Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/modellingDH/subliminal.git
   cd subliminal
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Vite will print a local URL, typically `http://localhost:5173`.

4. **Open the Episodes Finetuning Studio**:
   Navigate to:
   ```text
   http://localhost:5173/episodes
   ```
   *(You can also open `http://localhost:5173/` and click **Episodes Studio (Dev)** in the setup footer.)*

5. **Allow webcam access** when the browser prompts you. Wait ~2 seconds until the top status pill changes from `Booting Vision...` to **`Vision Live`**.

### Optional: Testing the Full Oracle with a Local LLM Server (Ollama / LM Studio)
If you want to test your tuned parameters in the full `/` Oracle view using a local model (no browser WebGPU download):
- **Ollama**: start Ollama with browser CORS enabled:
  ```bash
  OLLAMA_ORIGINS="*" ollama serve
  ```
  Then open `http://localhost:5173/`, switch to **Local Server (Ollama / LM Studio)**, click **Load Models**, pick a model (e.g. `gemma3:4b`), and start.
- **LM Studio**: enable the local server (`http://localhost:1234/v1`) and enable CORS in LM Studio's server settings.

---

## 3. Physical Testing Setup (Important for Consistency)

To get reliable, repeatable measurements across testers:
- **Browser window**: Keep the window maximized at `100%` zoom (the Studio is locked to the viewport with zero page scroll so the Oracle eye never shifts vertically).
- **Lighting**: Face a soft light source (avoid strong backlighting behind your head).
- **Position**: Sit comfortably **50–70 cm** from the webcam with your face centered and shoulders visible.
- **Check `Cognitive State` (left column)**: Before tuning, glance at the Oracle eye (upper center) and then at the text below it. Verify that `Eye Contact` increments when looking at the eye and `Text Zone` increments when looking at the text. If the boundary feels slightly off for your screen height, adjust **Eye-Contact Zone Max Y** in Episode 1.

---

## 4. Episode-by-Episode Finetuning Playbook

Switch between episodes using the **bottom footer bar**. Use **▶ Replay Episode** at any time to re-run the current test with updated sliders.

### Episode 1 — Reading & Eye Contact
- **Goal**: Typing feels calm and readable; the Oracle waits while you read and advances naturally when you look back up into its eye.
- **What to test**:
  1. Test **Short**, **Medium**, and **Long** sample texts.
  2. Read slowly without looking up — verify the gate shows *"Holding open — still reading/scanning"*.
  3. Finish reading and look up at the Oracle eye — verify `Transition Log` records `eye_contact_return`.
  4. Look up and nod/smile — verify `eye_contact_feedback`.
- **Key parameters**:
  - `Typing Speed` (`typingMsPerChar`): higher = slower typewriter.
  - `Min Post-Type Reading` & `Reading Time / Word`: baseline reading floor.
  - `Extend While Still Reading`: extra patience if eyes are still moving through the text.
  - `Eye-Contact Zone Max Y` & `Eye-Contact End-Read Hold`: vertical cutoff and hold duration for eye-contact return.

### Episode 2 — Reaction & Feedback
- **Goal**: Give enough time to process and react without feeling rushed, and never cut someone off mid-nod or mid-smile.
- **What to test**:
  1. Sit still during the 1.2s baseline, then try a subtle smile, a nod, a head shake, and scanning around.
  2. Verify scanning extends the window (`Soft-extended`), while a clear nod waits for the **Feedback Settle Tail** before closing.
- **Key parameters**:
  - `Observation Window` & `Max Soft Extension`.
  - `Early-Exit Grace Floor` & `Feedback Settle Tail` (`feedbackSettleMs`).
  - `Smile Sensitivity` & `Require Eye Contact for Early Exit`.

### Episode 3 — Card Scan & Decision
- **Goal**: Freely explore 2-card and 3-card spreads without accidental selection; lock in smoothly when you settle on a card.
- **What to test**:
  1. Toggle between **3-Card Tarot** and **2-Card Story**.
  2. Sweep your eyes across all cards during exploration — verify `Dwell paused while scanning cards...` appears when moving quickly.
  3. Rest comfortably on one card until the ring fills and locks in.
- **Key parameters**:
  - `Exploration Grace` & `Dwell Lock-In Time`.
  - `Scanning Velocity Freeze` & `Pause Dwell While Scanning`.
  - `Iris Gaze Weight` vs. `Head Yaw Weight` (increase Head Yaw weight if eye tracking feels jittery on wide monitors).

### Episode 4 — Eye Choreography
- **Goal**: Ensure the eye feels alive, attentive, and natural — never twitchy or uncanny.
- **What to test**:
  - Move left/right to test `Follow Face Strength`.
  - Switch simulated phases (`observing`, `thinking`, `typing`, `reading`) and emotions.
  - Toggle `Distracted: ON` to verify the gentle glance-back and double-blink.

### Episode 5 — Full Turn Dry-Run
- **Goal**: Feel the complete rhythm of a single turn (`Typing` → `Reading Gate` → `Observation Window` → `Verdict`) with zero LLM delay.
- **What to test**:
  - Adjust the **Global Pacing Multiplier** (`speedMultiplier`) at the top of the right panel (`1.0×` = baseline, `1.2×` = 20% calmer, `0.8×` = 20% faster) and verify the transition flow feels conversational.

### Episode 6 — Hand Cues (Aware & Unaware) *(Experimental)*
- **Goal**: Benchmark performance impact (FPS & ms latency) and tune unaware/aware hand cue thresholds before enabling in `/`.
- **Note**: Opening Episode 6 downloads MediaPipe's `gesture_recognizer.task` (~8.4 MB, one-time) with a live progress bar.
- **What to test**:
  1. Watch **Vision FPS** and **Hand Latency** — aim to keep Vision FPS ≥ 24 and Hand Latency comfortably under 20 ms by tuning `Recognizer Throttle` (5–8 Hz is usually ideal).
  2. Test **Unaware cues**:
     - Rest your chin on your hand (`hand_to_chin`)
     - Touch your cheek/forehead (`face_touch_comfort` — confirm **Occlusion Guard** switches to `ACTIVE`)
     - Quickly raise an open palm (`reactive_hold`)
     - Gesture expressively while talking (`enthusiasm_motion`)
  3. Test **Aware cues**: hold 👍 (`thumb_up`), 👎 (`thumb_down`), or ✋ (`open_palm`) steadily past `Aware Gesture Hold`.

---

## 5. Saving, Versioning & Sharing Your Finetuning

All parameters live in a single static file: **`src/config/oracleParams.json`**.

### Saving Locally (Dev Mode)
1. In the top bar, click **`+1`** next to the `Tag` field to bump `paramVersion` (e.g. `1.4.0-p1` → `1.4.0-p2`).
2. Add a brief description in **Version Notes** at the bottom of the right panel (e.g. *"calmer card dwell, raised eyeZoneMaxY for laptop"*).
3. Click **`Save to oracleParams.json`** (green button).
   - In local `npm run dev`, this writes directly to `src/config/oracleParams.json` on disk.
   - Click **← Oracle** to immediately test your saved settings in the full `/` experience.

### Verifying Which Parameter Version Is Active
- On the Setup screen (`/`), check the subtle footer line:
  `v1.4.0 · params 1.4.0-p2 · <commit>`
- Or open the browser console and inspect:
  ```js
  window.__SUBLIMINAL_VERSION__
  ```
- When building for online deployment (`npm run build:app`), `src/config/oracleParams.json` is statically bundled into `dist-app/`, and production builds ignore stale `localStorage` drafts by default so every user gets the exact released parameter version.

### Sharing Your Tuned Config With the Team
- **Non-Git workflow**: Click **Export JSON** in the top bar and send the downloaded `oracleParams-<tag>.json` file (along with brief notes on your screen/lighting setup and what improved).
- **Git workflow**:
  ```bash
  git checkout -b finetune/params-1.4.0-p2
  git add src/config/oracleParams.json
  git commit -m "chore(params): tune reading & card dwell (1.4.0-p2)"
  git push -u origin finetune/params-1.4.0-p2
  ```

---

## 6. Troubleshooting

| Symptom | Cause & Fix |
|---|---|
| Status pill shows `Camera Off (Enable)` or `Camera permission denied` | Click the pill (or allow camera access in browser site settings) and reload. |
| Status pill stays on `Booting Vision...` | Make sure no other app (Zoom/Meet) has locked the webcam, and check browser console for WebGL errors. |
| Sliders feel different from another tester's machine | Click **Reset** in the top bar to discard local browser drafts and reload the committed `src/config/oracleParams.json`. |
| Episode 6 hand model fails to download | Check internet access to `storage.googleapis.com` (first load fetches `gesture_recognizer.task`) and click **Retry**. To run fully offline, place `gesture_recognizer.task` in `public/mediapipe/models/`. |
| Local Ollama server rejected by browser | Restart Ollama with `OLLAMA_ORIGINS="*" ollama serve`. |
