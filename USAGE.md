# Subliminal Eye Library

A React library for non-verbal communication through dynamic eye visualization and biometric metrics.

## Installation

```bash
npm install subliminal-eye
# or
yarn add subliminal-eye
```

## Usage

### Basic Component

The `Subliminal` component provides a full-screen eye visualization with built-in camera handling and metrics processing.

```jsx
import { Subliminal } from 'subliminal-eye';

function App() {
  const [isCameraOn, setIsCameraOn] = useState(false);

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Subliminal 
        isCameraOn={isCameraOn} 
        onCameraToggle={() => setIsCameraOn(!isCameraOn)}
        analysisFrequency={30} // Frames per second (default: 30)
      />
    </div>
  );
}
```

### Using Metrics Hook

You can access the raw metrics (attention, emotion, blink rate, etc.) using the `useSubliminal` hook. Note that `metricsEngine` must be running (usually via the `Subliminal` component or manually initialized).

```jsx
import { useSubliminal } from 'subliminal-eye';

function MetricsDisplay() {
  const metrics = useSubliminal();

  return (
    <div>
      <h3>Metrics</h3>
      <p>Attention: {metrics.attentionScore.toFixed(0)}%</p>
      <p>Emotion: {metrics.currentEmotion} ({metrics.emotionConfidence.toFixed(2)})</p>
      <p>Blink Rate: {metrics.blinkRatePerMin} bpm</p>
    </div>
  );
}
```

### Custom Visualization

If you want to build your own visualization using the metrics, you can use `DynamicEyeLogo` directly.

```jsx
import { DynamicEyeLogo, useSubliminal } from 'subliminal-eye';

function CustomEye() {
  const metrics = useSubliminal();

  return (
    <DynamicEyeLogo
      isFocused={metrics.focusState === 'Focused'}
      isBlinking={metrics.isBlinking}
      gazeX={metrics.gazeX}
      gazeY={metrics.gazeY}
      currentEmotion={metrics.currentEmotion}
      // ... other props
    />
  );
}
```
