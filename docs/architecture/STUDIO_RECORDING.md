# Studio Recording & Dataset Scrubber

## Overview
Subliminal Eye Studio enables recording high-fidelity facial landmark trajectories, biometric time-series signals, video frames, and replaying them with a timeline scrubber for fine-tuning gesture and emotion detection.

---

## Capabilities

### 1. High-Fidelity Recording (`useStudioRecorder.js`)
- Records 478 MediaPipe 3D face mesh landmarks, 52 blendshape coefficients, and transformation matrices per frame.
- Captures synchronized analyzer signals (gaze, blinking, pupil dilation, breathing, head gestures, emotions).
- Frame-rate throttling and timestamp synchronization.

### 2. Interactive Timeline Scrubber (`TimelineScrubber.jsx`)
- Variable playback speeds ($0.25\times$, $0.5\times$, $1.0\times$, $2.0\times$).
- Scrub through recorded frames frame-by-frame with waveform/action mark indicators.
- Loop region selection for focused gesture analysis.

### 3. Landmark & Iris Visualizer (`LandmarksPreview.jsx`)
- 2D Canvas overlay rendering face mesh triangulation, eye socket contours, and iris gaze vectors.
- Real-time comparison between live detection and recorded benchmark ground truth.

### 4. Dataset Export / Import
- Single-click export of recorded sessions as `.json` or compressed `.zip` packages containing raw blendshapes, timestamps, and analyzer annotations.
- Ready for offline model validation and gesture benchmark tests.
