# Subliminal Eye

A React library for non-verbal communication through dynamic eye visualization and biometric metrics using a modular, event-driven architecture.

## Features

- **Dynamic Eye Visualization**: Responsive, animated eye that reacts to user metrics
- **Modular Analyzer System**: Independent analyzers for emotion, gaze, blink, pupil, breathing, and attention
- **RxJS Event Orchestration**: Time-window buffering for smooth, responsive animations
- **Layer-Based Animation**: Hierarchical layers (Mirroring, Emotions, Meaning, States) that automatically merge
- **Head Gesture Recognition**: Yes (nod) and No (shake) detection with cultural context support
- **Composable Hooks**: Split into focused hooks (`useCameraStream`, `useVisionPipeline`, `useCalibration`)

## Installation

```bash
npm install subliminal-eye
```

Or from GitHub:

```json
{
  "dependencies": {
    "subliminal-eye": "github:modellingDH/subliminal"
  }
}
```

## Quick Start

### 1. Props-based Eye (no camera)

```jsx
import { DynamicEyeLogo } from 'subliminal-eye';

function App() {
  return (
    <DynamicEyeLogo
      size={72}
      isOpen={true}
      isFocused={true}
      gazeX={0.5}
      gazeY={0.5}
      currentEmotion="neutral"
    />
  );
}
```

### 2. Full App with Camera

```jsx
import { Subliminal } from 'subliminal-eye';

function App() {
  return <Subliminal isCameraOn={false} />;
}
```

### 3. Custom Layout with Hook

```jsx
import { useSubliminal, SubliminalEye, setMediaPipeBasePath } from 'subliminal-eye';

setMediaPipeBasePath('/mediapipe');

function App() {
  const subliminal = useSubliminal({ initialIsCameraOn: false });

  return (
    <div>
      <button onClick={subliminal.toggleCamera}>
        {subliminal.isCameraOn ? 'Stop' : 'Start'}
      </button>
      <SubliminalEye {...subliminal} scale={2} />
    </div>
  );
}
```

## MediaPipe Setup

Face detection requires MediaPipe WASM files. Copy them to your public folder:

```bash
cp -r node_modules/subliminal-eye/dist/mediapipe public/mediapipe
```

Then configure the base path:

```js
import { setMediaPipeBasePath } from 'subliminal-eye';
setMediaPipeBasePath('/mediapipe');
```

## Exports

```js
// Core hook
export { useSubliminal } from 'subliminal-eye';

// Components
export { Subliminal } from 'subliminal-eye';       // Full app
export { SubliminalEye } from 'subliminal-eye';    // Eye + video
export { DynamicEyeLogo } from 'subliminal-eye';   // Eye only

// Optional UI
export { ControlMenu } from 'subliminal-eye';
export { LayerDebugMenu } from 'subliminal-eye';

// Context (lightweight wrapper)
export { SubliminalProvider, useSubliminalContext } from 'subliminal-eye';

// Vision utilities
export { setMediaPipeBasePath } from 'subliminal-eye';
```

## Hook Composition

The main `useSubliminal` hook is composed from focused hooks:

| Hook | Responsibility |
|------|----------------|
| `useCameraStream` | Camera toggle, video ref, focus/blur handling |
| `useVisionPipeline` | MediaPipe, analyzers, orchestration, animation |
| `useCalibration` | 9-point gaze calibration |

## Routes (Dev Server)

| Path | Description |
|------|-------------|
| `/` | Main Subliminal app |
| `/finetuning` | Head gesture workbench |
| `/simple-eye` | Props-based eye demo |
| `/simple-camera` | Minimal camera integration |

## Examples

- **[basic-demo](examples/basic-demo)**: Full app with metrics display
- **[embedding-demo](examples/embedding-demo)**: GitHub dependency + MediaPipe setup
- **[camera-test](examples/camera-test)**: Camera debugging tool
- **[babel-reading](examples/babel-reading)**: Eye + 3D Book integration (based on [babel-catalogue](https://github.com/modellingDH/babel-catalogue))

```bash
cd examples/basic-demo
npm install
npm run dev
```

## Documentation

- [Usage Guide](USAGE.md)
- [Head Gestures](HEAD_GESTURES.md)
- [Layer 3 Meaning](LAYER3_MEANING.md)
- [Animation Flow](ANIMATION_FLOW.md)
- [API Types](src/index.d.ts)

## License

MIT
