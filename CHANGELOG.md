# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.1] - 2026-11-19

### Added
- **Local Server Backend for Subliminal Oracle**: Added an OpenAI-compatible inference server option in the Oracle setup screen (`ModelLoaderOverlay` + `LocalLLMEngine.initLocalServer`), supporting Ollama (`:11434/v1`), LM Studio (`:1234/v1`), llama.cpp/vLLM (`:8080/v1`), or any custom endpoint with one-click `/models` discovery, model selection, optional in-memory API key, and automatic heuristic fallback.

## [1.3.0] - 2026-11-19

### Added

- **Subliminal Oracle — Adaptive Local-AI Showcase (New Main View `/`)**:
  - Zero-input conversational & visual-card experience powered by local in-browser WebLLM (`gemma3-1b-it`, `gemma-2-2b-it`, `Qwen2.5-1.5B-Instruct`) running in a Web Worker with persistent browser caching and an Instant Heuristic fallback.
  - **Adaptive Engagement Orchestrator (`OracleGameManager`)**: Scores facial engagement per turn and autonomously explores & sticks with the most engaging approach across **Learning Humans**, **Symbolic Tarot (3-card spreads)**, **Storytelling Scenes (2-card spreads)**, **Big Five**, **The Proust Mirror**, and **Cold-Read**.
  - **Visual Card Table & Auto-Calibrated Gaze Selection (`CardTableStage`, `CardArtwork`, `CardGazeSelector`)**: 12 bespoke illustrated cards spread wide across the screen with implicit center auto-calibration, fused iris gaze + head-yaw tracking, 2.0s exploration grace period, and 3.0s dwell selection.
  - **Gaze-Verified Reading Gate (`ReadingGate`)**: Human-paced typewriter reveal + attention verification ensuring the person has read the text before evaluating reactions.
  - **Persistent 18D Person Recognition (`faceSignature.js`, `UserIdentityStore.js`)**: 18-dimensional IOD-normalized 3D landmark descriptor stored in IndexedDB with a **Forget About Me** reset control.
  - **Expressive Eye Controller (`EyeController.js`)**: MCP-compatible in-process `eyeCommand` tool interface + `DynamicEyeLogo` `mirrorSignals={false}`, `gazeTarget`, and `pupilScaleOverride` so the eye follows you, dilates while thinking, wanders when alone, and glances back to attract attention when distracted.
  - **Live UX & Prompt Finetuning (`OracleFinetunePanel.jsx`, `oracleConfig.js`)**: Live-editable persona prompts, pacing sliders, eye control settings, and JSON export.
  - **Insights Side Panel (`BeliefRecapPanel.jsx`)**: Hidden by default, shows learned beliefs, confidence bars, mini card thumbnails, and **Test My Understanding** verification turns.

### Fixed

- **Multi-Person Tracker (`MultiFaceTracker.js` & `MultiSubliminalCanvas.jsx`)**:
  - Prevented unspawned fleeting passersby from polluting ghost Re-ID memory or emitting `despawned`.
  - Upgraded ghost Re-ID to 18D RMS distance matching to eliminate false-positive stranger matches.
  - Enforced strictly one `isMainUser` (`isForemost`).
  - Fixed inverted `repulseX` sign in mirrored slot coordinates.
  - Gave secondary eyes in `MultiSubliminalCanvas` independent per-person gaze and blink tracking instead of copying person 0.
  - Cleared `spawnedTrackIds` and `previousMainPersonId` on `reset()` and `setEnabled(false)`.
- **Analyzers & Packaging**:
  - Fixed single-person landmark guard bug in `BreathingAnalyzer.js` (`faceLandmarks[0]?.length < 2`).
  - Cleaned duplicate constructor assignments in `PupilAnalyzer.js`.
  - Moved `@mlc-ai/web-llm` to `optionalDependencies` so npm library consumers stay lean.
  - Updated `USAGE.md`, `README.md`, and `src/index.d.ts` (moved classic eye view to `/eye`).

## [1.2.0] - 2026-09-14

### Added

- **3D Geometric Person Re-Identification**:
  - Scale- and pose-invariant 3D facial feature extraction (`computeFaceSignature`) based on 5 landmark proportion ratios.
  - Cosine similarity comparison (`computeSignatureSimilarity`) for zero-overhead client-side face recognition.
- **Ghost Track Memory (60s Retention)**:
  - Preserves identity, palette, facial signature, and spatial position for 60 seconds after departure.
  - Automatically re-identifies returning users and restores their previous eye color palette without spawn latency.
- **Palette Lease Pool**:
  - Replaced naive modulo color assignment with an active palette lease pool, preventing color collision when users arrive and depart in random order.
- **Audience Change & Lifecycle Events**:
  - Unified `onPersonChange` callback for `spawned`, `despawned`, `reidentified`, and `main_changed` events.
  - Dedicated event hooks: `onPersonEnter`, `onPersonLeave`, `onPersonReidentified`, and `onMainPersonChange`.
- **Memory Query & Pruning APIs**:
  - Added `getGhostPeople()`, `getKnownPeople()`, `forgetPerson(id)`, and `clearGhostMemory()`.
- **Global Distance-Sorted Bipartite Matching**:
  - Replaced order-dependent greedy loops with global pairwise matching to ensure stable identity assignment when people move close.

## [1.0.4] - 2026-01-20

### Added

- **Reading Animation**: 
  - Implemented "Eye Pretending to Read" animation in `DynamicEyeLogo`.
  - Realistic left-to-right scanning with line breaks from bottom-right to bottom-left.
  - 5-second duration lock with conflict avoidance for robust visibility.
- **Debug Features**:
  - Added "Reading" button `[¬_¬]` to Layer 4 Debug Menu.
  - Added "Simulate Reading" toggle in `SimpleEyeToggle` for isolated testing.
- **Layer Configuration**:
  - Updated `LayeredEventSynthesizer` to correctly map `meaning` events to `meaningAction`.
  - Updated `layerBehaviorConfig` to allow `meaning` events in Layer 4.

## [0.3.0] - 2025-01-XX

### Added

- **Modular Architecture**: Complete refactor into independent analyzer modules
  - `EmotionAnalyzer`, `BlinkAnalyzer`, `GazeAnalyzer`, `PupilAnalyzer`, `BreathingAnalyzer`, `AttentionAnalyzer`
  - Base `Analyzer` class with event emission and error handling
  - `AnalyzerManager` for orchestrating all analyzers
- **RxJS Event Orchestration**: 
  - `EventOrchestrator` with time-window buffering (50ms for fast mirroring)
  - Dynamic layer-based event filtering
  - `EventSynthesizer` and `LayeredEventSynthesizer` for hierarchical animation layers
- **Declarative Animation System**:
  - JSON-based `animationConfig.json` for animation behaviors
  - `AnimationSynthesizer` interprets config and generates final animation state
  - Support for blend modes: override, lerp, multiply, add
- **Layer-Based Animation Hierarchy**:
  - Layer 0: Mirroring (base - eye landmarks, pupil, gaze, breathing)
  - Layer 1: Emotions (sustained 1s+)
  - Layer 3: Meaning (placeholder for future)
  - Layer 4: States (blinking, engaged/disengaged)
  - Automatic merging with priority-based collision resolution
- **Layer Debug Menu**: 
  - Minimalistic vertical islands for each layer
  - Toggle switches to enable/disable entire layers
  - Manual emotion/state triggers for testing
  - localStorage persistence for layer states
- **Documentation**:
  - `ARCHITECTURE.md` - Modular system overview
  - `ANIMATION_FLOW.md` - Animation synthesis pipeline
  - `ANIMATION_SYSTEM_PLAN.md` - Detailed implementation plan
  - `FEATURE_CLASSIFICATION.md` - Feature classification by layer
  - `LAYER_CLARIFICATION.md` - Layer hierarchy explanation
  - `LAYER_MERGING_APPROACH.md` - Automatic merging approach
  - `UPDATED_LAYER_STRUCTURE.md` - Current layer structure

### Changed

- **Breaking**: Replaced monolithic `MetricsEngine` with modular analyzer system
- **Breaking**: `useSubliminal` hook now uses analyzer system instead of direct metrics
- Animation state now uses declarative configuration instead of hardcoded logic
- Improved responsiveness: reduced event buffer window to 50ms for faster mirroring
- Layer menus positioned vertically centered on left/right sides
- Camera control menu moved to bottom-right corner

### Removed

- Legacy `MetricsEngine` implementation (replaced by modular system)
- Legacy `Subliminal` component (replaced by refactored version)
- `/old` route (legacy system no longer available)
- `EmotionDebugMenu` component (replaced by `LayerDebugMenu`)
- `ROUTING.md` (no longer needed)

### Fixed

- Blink animation now works correctly through event pipeline
- Eyelid opening speed improved (faster mirroring response)
- Toggle switches now animate properly with state-based classes
- Layer state persistence across page reloads

## [0.2.0] - 2025-11-29

### Added

- **Modular Architecture**: Core logic extracted into `useSubliminal` hook
  - New `SubliminalEye` component for standalone eye rendering
  - New `ControlMenu` component for camera/gaze/calibration controls
  - New `EmotionDebugMenu` component for emotion override testing
- **Clickable Eye**: Eye is now clickable to toggle camera on/off
- **State Persistence**: Camera state persisted to localStorage
- **Auto-Resume**: Camera automatically resumes when window regains focus (if previously on)
- **Default ON**: Camera now defaults to enabled on initial load
- **Documentation**:
  - Added `USAGE.md` with modular component examples
  - Added `DEPLOYMENT.md` for Docker/Kubernetes deployment
  - Created `examples/custom-layout` demonstrating modular usage

### Changed

- Camera defaults to ON instead of OFF
- Simplified `App.jsx` - camera state now managed internally
- Updated Docker/K8s configs from "immersion-app" to "subliminal-eye"
- Window focus/blur now preserves user's intended camera state

### Fixed

- Camera auto-pause on window blur now correctly preserves state
- Improved camera state synchronization across components

## [0.1.0] - 2025-11-28

### Added

- Initial release with basic subliminal eye functionality
- MediaPipe face tracking integration
- Dynamic eye visualization with emotions
- Gaze tracking and calibration
- Biometric metrics (attention, tiredness, blink rate)
- React hook for metrics access
- Docker and Kubernetes deployment configs
