# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
