# Subliminal Eye

A high-performance React library and adaptive local-AI showcase for **non-verbal human-computer communication** — capturing both **aware** (intentional) and **unaware** (autonomic & subconscious) human signals to drive expressive biometric eye avatars, adaptive pacing, and zero-input interaction.

[![npm version](https://img.shields.io/badge/version-1.4.0-purple.svg)](https://www.npmjs.com/package/subliminal-eye)
[![License: CC BY-NC 4.0](https://img.shields.io/badge/License-CC_BY--NC_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc/4.0/)

---

## 🧠 Core Concept: Non-Verbal Communication (Aware vs. Unaware)

Human communication goes far beyond words. **Subliminal** models non-verbal interaction across two complementary channels:

| Channel | Signal Category | Examples | Role in Interaction |
|---|---|---|---|
| **Aware** *(Intentional)* | **Communicative Gaze & Gestures** | Returning eye contact to the Oracle eye after reading, deliberate head nods / shakes, intentional gaze dwell on cards, thumbs-up/down, open-palm pause | Explicit feedback, turn-taking ("I've finished reading, I'm addressing you"), and clear decisions |
| **Unaware** *(Autonomic & Subconscious)* | **Physiological / Body Reactions** | Pupil dilation, heart rate (rPPG), breathing rhythm, blink rate & bursts | Cognitive load, arousal, calm vs. tension, engagement depth |
| **Unaware** *(Autonomic & Subconscious)* | **Micro-Expressions** | Fleeting brow furrows, subtle recognition smiles, lip tension, eye widening | Immediate emotional resonance before a conscious response forms |
| **Unaware** *(Autonomic & Subconscious)* | **Reactive Movements** | Head tilt/aversion, hand-to-chin pensive touch, self-soothing face touch, instinctive open-palm "hold on / slow down", expressive hand motion bursts, interface scanning vs. settling | Reveals whether the person is still reading, scanning, deliberating, hesitant, or enthusiastic — letting the system adapt its pacing naturally instead of relying on rigid timers |

Because human turn-taking relies heavily on **eye contact** (reading text/cards, then looking up into the other's eyes to signal readiness or give feedback), the main Oracle interface is kept deliberately minimal and distraction-free.

---

## ✨ Key Features

- **👁️ Dynamic Expressive Eye Avatar**: Hyper-responsive vector SVG eye with organic physics, smooth breathing dilation, and emotive eyelid kinematics.
- **🆔 Person Re-Identification & Persistent Palettes (v1.2.0)**:
  - **3D Geometric Face Fingerprinting**: Computes 5 scale- and pose-invariant facial proportion ratios directly from MediaPipe landmarks without external neural network overhead.
  - **Ghost Track Memory (60s Retention)**: Remembers departed users for 60 seconds. When a person steps away and returns, their identity and exact chromatic palette are restored immediately.
  - **Palette Lease Pool**: Guarantees distinct color assignment across all active and returning users without color collisions.
  - **Person Change Callbacks**: Granular events (`onPersonChange`, `onMainPersonChange`, `onPersonEnter`, `onPersonLeave`, `onPersonReidentified`) for UI reactive changes.
- **👥 Multi-Person Spatial Tracking**:
  - Tracks up to 4 simultaneous people with distinct chromatic palettes (Violet, Magenta, Mint, Amber).
  - **Presence Hysteresis (2.5s)**: Eliminates false triggers from passersby.
  - **Zero-Overlap Discrete Staging**: Dynamic slot arrangement (24%/76% for pairs; 18%/50%/82% for trios).
  - **Foreground/Background Depth Layering**: Relative scaling ($1.0\times$ baseline for closest person) with Z-index elevation and atmospheric opacity.
  - **Ultra-Slow (2.5s) Cinematic Transitions**: Serene, non-distracting repositioning and swap crossfades.
- **📐 Parallax-Invariant Gaze Tracking**: Socket-relative iris normalization cancels vertical parallax from laptop lid tilts.
- **💬 Real-Time Perception Subtitles**: Non-verbal comprehension feedback anchored dynamically below the focus eye.
- **🎬 Studio Recorder & Timeline Scrubber**: Record, scrub, and export 478 face landmarks and biometric signals.
- **🧩 Modular Analyzer Pipeline**: Independent analyzers for emotion, gaze, blink, pupil, breathing, attention, and head gestures (nod/shake).
- **⚡ RxJS Event Orchestration**: Multi-layer animation synthesis with priority arbitration.

---

## 📦 Installation

```bash
npm install subliminal-eye
```

Or install directly from GitHub:

```bash
npm install github:Unsquarable/subliminal#v1.3.1
```

---

## 🚀 Quick Start

### 1. All-in-One Application

The simplest way to render the full reactive experience with camera controls:

```jsx
import React from 'react';
import { Subliminal } from 'subliminal-eye';

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#0a0a0f' }}>
      <Subliminal isCameraOn={false} />
    </div>
  );
}
```

### 2. Multi-Person Spatial Eye Canvas

Render multi-user tracking in a custom container:

```jsx
import React from 'react';
import { useSubliminal, MultiSubliminalCanvas, PerceptionCaption } from 'subliminal-eye';

export default function SpatialExperience() {
  const {
    isCameraOn,
    isTracked,
    trackedPeople,
    animationState,
    toggleCamera,
    videoRef
  } = useSubliminal({ initialIsCameraOn: true });

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      {/* Hidden video element required for MediaPipe */}
      <video ref={videoRef} className="hidden" playsInline muted autoPlay />

      <MultiSubliminalCanvas
        trackedPeople={trackedPeople}
        isCameraOn={isCameraOn}
        isTracked={isTracked}
        animationState={animationState}
      />
    </div>
  );
}
```

### 3. Person Change Events & Re-Identification (v1.2.0)

React to audience changes, re-identified returning people, or focus switches:

```jsx
import React from 'react';
import { Subliminal, useSubliminal } from 'subliminal-eye';

// Declarative approach with callbacks:
export default function InteractiveApp() {
  return (
    <Subliminal
      isCameraOn={true}
      enableMultiTrack={true}
      enableReIdentification={true}
      ghostTtlMs={60000} // 60s memory retention for returning visitors
      onPersonChange={(event) => {
        console.log(`Person event [${event.type}]:`, event.person);
      }}
      onMainPersonChange={(mainPerson, prevPerson) => {
        console.log(`Focus eye changed from ${prevPerson?.id} to ${mainPerson?.id}`);
      }}
      onPersonReidentified={(person) => {
        console.log(`Welcome back ${person.id} with ${person.palette.name} eye!`);
      }}
    />
  );
}
```

Or query re-identification memory programmatically:

```jsx
const {
  trackedPeople,
  mainPerson,
  getGhostPeople,
  getKnownPeople,
  forgetPerson
} = useSubliminal();
```

### 4. Classic Modality (Single Eye / No Spawning)

To disable multi-eye spawning and enforce the iconic single central eye:

```jsx
import React from 'react';
import { Subliminal } from 'subliminal-eye';

// Option A: Via component props
export default function ClassicApp() {
  return <Subliminal isCameraOn={true} enableMultiTrack={false} mode="classic" />;
}
```

```jsx
// Option B: Via useSubliminal hook
import { useSubliminal, SubliminalEye } from 'subliminal-eye';

export default function CustomClassicApp() {
  const subliminal = useSubliminal({
    initialIsCameraOn: true,
    enableMultiTrack: false // Classic modality
  });

  return <SubliminalEye {...subliminal} enableMultiTrack={false} scale={2.5} />;
}
```

### 5. Standalone Declarative Eye (No Camera)

```jsx
import React from 'react';
import { DynamicEyeLogo } from 'subliminal-eye';

export default function StaticEye() {
  return (
    <DynamicEyeLogo
      size={180}
      isOpen={true}
      isFocused={true}
      palette={{
        stops: ['#a855f7', '#7c3aed', '#6366f1'],
        iris: '#7c3aed',
        glow: 'rgba(168, 85, 247, 0.6)'
      }}
    />
  );
}
```

---

## 🛠️ MediaPipe Setup

Subliminal Eye uses Google MediaPipe for face and iris landmarking. Copy the required WASM and task models to your public directory:

```bash
# In your project root
cp -r node_modules/subliminal-eye/dist/mediapipe public/mediapipe
```

Then configure the asset base path:

```js
import { setMediaPipeBasePath } from 'subliminal-eye';

setMediaPipeBasePath('/mediapipe');
```

---

## 📚 API Reference

### Exported Components

| Component | Description |
|-----------|-------------|
| `<Subliminal />` | Full standalone application with eye, controls, debug menus, and perception text. |
| `<SubliminalEye />` | Scalable eye viewport with camera states, calibration, and subtitles. |
| `<MultiSubliminalCanvas />` | Multi-person spatial eye rendering canvas with zero-overlap layout and Z-indexing. |
| `<DynamicEyeLogo />` | Core SVG eye component with GPU-accelerated continuous rAF physics. |
| `<PerceptionCaption />` | Cinematic floating subtitle pill anchored to the active user. |
| `<ControlMenu />` | Collapsible floating glassmorphic toolbar for camera & calibration. |
| `<LayerDebugMenu />` | Diagnostic panel for real-time biometric layer inspection. |

### Exported Hooks & Utilities

| Export | Purpose |
|--------|---------|
| `useSubliminal(options)` | Master hook orchestrating camera, vision pipeline, calibration, and multi-user tracking. |
| `usePerceptionText(options)` | Transforms continuous biometric stream into natural non-verbal captions. |
| `useVisionPipeline(options)` | Low-level MediaPipe processing, analyzers, and tracker loop. |
| `useCameraStream(options)` | Camera lifecycle, permissions, background tab pause/resume. |
| `useCalibration()` | 9-point gaze calibration matrix. |
| `MultiFaceTracker` | Core tracking class managing spatial slots, ghost memory, and palette leasing. |
| `computeFaceSignature(landmarks, metrics)` | 5D scale- and pose-invariant 3D geometric facial ratio extractor. |
| `computeSignatureSimilarity(sigA, sigB)` | Cosine similarity comparator for facial proportion vectors. |
| `PERSON_PALETTES` | Predefined chromatic eye palette definitions (Violet, Magenta, Mint, Amber). |

---

## 🧭 Routes & Developer Tools

| Route | Description |
|-------|-------------|
| `/` | **Subliminal Oracle** (Main View): Zero-input adaptive AI (in-browser WebLLM or local Ollama/LM Studio server) with expressive face-following eye, cognitive-state adaptive pacing, visual Tarot & Storytelling cards, 18D recognition, & Belief Recap |
| `/episodes` | **Episodes Finetuning Studio (Dev)**: Isolated, replayable episodes for tuning reading/eye-contact gates, reaction windows, card scanning, eye choreography, and experimental aware/unaware hand cues, with direct persistence to `src/config/oracleParams.json` |
| `/eye` | Classic & Multi-Person Spatial Subliminal Eye interactive experience |
| `/studio` | Dataset Recorder, timeline scrubber, and landmark visualizer |
| `/finetuning` | Head gesture calibration workbench |
| `/simple-eye` | Standalone props-based eye demonstration |
| `/simple-camera` | Minimal camera integration testbed |

---

## 📖 Extended Documentation

- [Finetuning & Tester Guide](docs/FINETUNING_TESTER_GUIDE.md)
- [Usage Guide](USAGE.md)
- [Multi-Person Spatial Tracking Architecture](docs/architecture/MULTI_PERSON_SPATIAL_TRACKING.md)
- [Studio Recording & Dataset Scrubber](docs/architecture/STUDIO_RECORDING.md)
- [Architecture Overview](docs/architecture/ARCHITECTURE.md)
- [Animation Synthesis Flow](docs/architecture/ANIMATION_FLOW.md)
- [Head Gesture Recognition](docs/architecture/HEAD_GESTURES.md)
- [Aruba & Apache Deployment Guide](docs/ARUBA_DEPLOYMENT.md)

---

## 📄 License

CC BY-NC 4.0 © [Alessio Antonini](https://www.eyejoy.com/) ([Unsquarable](https://github.com/Unsquarable)) — Attribution-NonCommercial 4.0 International. See [LICENSE](LICENSE).
