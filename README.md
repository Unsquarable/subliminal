# Subliminal Eye

A React library for non-verbal communication through dynamic eye visualization and biometric metrics.

## Features

- **Dynamic Eye Visualization**: A responsive, animated eye that reacts to user metrics.
- **Biometric Metrics**: Tracks attention, emotion, blink rate, and gaze direction using MediaPipe.
- **React Hook**: `useSubliminal` hook for easy access to real-time metrics.
- **Modular Components**: Use the `SubliminalEye` and controls separately for custom layouts.
- **Event Driven**: Subscribe to metric updates via an event emitter.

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
