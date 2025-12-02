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

## Embedding in another app via GitHub (no npm publish)

If you don't want to publish `subliminal-eye` to npm yet, you can consume it directly from this GitHub repository using a tag or commit hash.

1. **Build and tag a release in this repo**

From the `subliminal` project root:

```bash
npm install
npm run build
# commit changes including dist/ if needed
git commit -am "Release x.y.z with DynamicEye and SubliminalProvider"
git tag vx.y.z
git push origin vx.y.z
```

2. **Add the dependency in your host app**

In your host app's `package.json`:

```json
{
  "dependencies": {
    "subliminal-eye": "github:alessioantonini/subliminal#vx.y.z"
  }
}
```

Then run:

```bash
npm install
```

3. **Use `DynamicEye` and `SubliminalProvider` in the host app**

```tsx
import {
  DynamicEye,
  SubliminalProvider,
  useSubliminal,
  type DynamicEyeProps,
  type SubliminalContext,
} from 'subliminal-eye';

function EyeFromBiometrics({ biometric, isCameraOn, isWindowFocused }: {
  biometric: { isBlinking: boolean; gazeX: number; gazeY: number };
  isCameraOn: boolean;
  isWindowFocused: boolean;
}) {
  return (
    <DynamicEye
      size={72}
      isOpen={isCameraOn}
      isFocused={isWindowFocused}
      isBlinking={biometric.isBlinking}
      gazeX={biometric.gazeX}
      gazeY={biometric.gazeY}
    />
  );
}

function App() {
  return (
    <SubliminalProvider>
      {/* Your layout and components here */}
    </SubliminalProvider>
  );
}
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
