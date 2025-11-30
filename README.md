# Subliminal Eye

A React library for non-verbal communication through dynamic eye visualization and biometric metrics using a modular, event-driven architecture.

## Features

### Layer 3: Head Gesture Recognition
- **Yes (Nod)**: Single blink animation
- **No (Shake)**: Double blink animation
- Real-time detection from head pose tracking
- Cultural context support (see `LAYER3_MEANING.md`)

## Features

- **Dynamic Eye Visualization**: A responsive, animated eye that reacts to user metrics with hierarchical animation layers.
- **Modular Analyzer System**: Independent analyzers for emotion, gaze, blink, pupil, breathing, and attention detection.
- **RxJS Event Orchestration**: Time-window buffering and event synthesis for smooth, responsive animations.
- **Declarative Animation Configuration**: JSON-based animation config for easy customization without code changes.
- **Layer-Based Animation System**: Hierarchical layers (Mirroring, Emotions, Meaning, States) that automatically merge.
- **React Hook**: `useSubliminal` hook for easy access to real-time metrics and animation state.
- **Modular Components**: Use the `SubliminalEye` and controls separately for custom layouts.

## Installation

```bash
npm install subliminal-eye
```

## Quick Start

```jsx
import { Subliminal } from 'subliminal-eye';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Subliminal isCameraOn={true} />
    </div>
  );
}
```

## Documentation

- [Usage Guide](USAGE.md)
- [API Reference](src/index.d.ts)

## Examples

Check out the [Basic Demo](examples/basic-demo) for a complete example project.

To run the example locally:

```bash
cd examples/basic-demo
npm install
npm run dev
```

## License

MIT
