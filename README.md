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

3. **Set up MediaPipe files (required for face detection)**

The package includes MediaPipe WASM files that need to be accessible at runtime. You have two options:

**Option A: Copy files to your public folder (recommended)**

Copy the MediaPipe files from `node_modules/subliminal-eye/dist/mediapipe` to your app's `public/mediapipe` folder:

```bash
# After npm install
cp -r node_modules/subliminal-eye/dist/mediapipe public/mediapipe
```

Then configure the base path in your app:

```tsx
import { setMediaPipeBasePath } from 'subliminal-eye';

// Set this before using any face detection features
setMediaPipeBasePath('/mediapipe');
```

**Option B: Use a custom path**

If you serve MediaPipe files from a different location (e.g., CDN or custom path):

```tsx
import { setMediaPipeBasePath } from 'subliminal-eye';

setMediaPipeBasePath('https://cdn.example.com/mediapipe');
// or
setMediaPipeBasePath('/custom/path/to/mediapipe');
```

**Note:** If you're using Vite, you can automate the copy with a `postinstall` script. See `examples/embedding-demo` for a working example.

4. **Recommended camera UX pattern (for `Subliminal` / engine hooks)**

When embedding Subliminal as a module, use this pattern for a robust camera experience:

- **One-time setup:** Call `setMediaPipeBasePath('/mediapipe')` (or your CDN path) **once at app startup**.
- **Always-mounted video:** Render the component/hook that exposes `videoRef` and always render the hidden `<video ref={videoRef} />` while your app is mounted (do not gate the video element behind `isCameraOn`).
- **User-driven camera start/stop:** Wire a button (or similar UI) to call `toggleCamera()` from `useSubliminal` or the `Subliminal` component. This satisfies browser requirements for a user gesture before `getUserMedia`.
- **State-driven orchestration:** Let the hook handle MediaPipe + metrics whenever `isCameraOn` is `true`; your app only controls the high-level camera state.

> **Note:** Some browsers may allow auto-start after prior permissions, but you should not rely on this for a general-purpose module. Designing around an explicit "Start camera" interaction is the most resilient cross-browser pattern.

5. **Video element requirements (for `Subliminal` and `SubliminalEye` components)**

If you're using the `Subliminal` or `SubliminalEye` components (which include camera/face detection), ensure the video element is properly embedded:

- **The video element must be in the DOM**: The `SubliminalEye` component includes a hidden video element (`1px × 1px`, `opacity-0`) that MediaPipe uses for processing. This element is automatically rendered when you use `Subliminal` or `SubliminalEye`.

- **Don't hide the component with `display: none`**: If you conditionally render `Subliminal` or `SubliminalEye`, use `visibility: hidden` or `opacity: 0` instead of `display: none` to keep the video element in the DOM.

- **Ensure the component is mounted**: The video element is created when the component mounts. If you're conditionally rendering, make sure the component stays mounted even when the camera is off.

**Example - Correct conditional rendering:**

```tsx
// ✅ Good: Component stays mounted, just hidden
<div style={{ visibility: isCameraOn ? 'visible' : 'hidden' }}>
  <Subliminal isCameraOn={isCameraOn} />
</div>

// ❌ Bad: Component unmounts, video element removed from DOM
{isCameraOn && <Subliminal isCameraOn={true} />}
```

**Note:** If you're only using `DynamicEye` (without camera features), you don't need to worry about the video element.

5. **Use `DynamicEye` and `SubliminalProvider` in the host app**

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

6. **Minimal camera embedding with an external button**

For a minimal integration (one eye + one button, no menus), mirror the `/simple-camera` example using the engine hook and `SubliminalEye`:

```tsx
import {
  useSubliminal,
  SubliminalEye,
  setMediaPipeBasePath,
} from 'subliminal-eye';

// Configure MediaPipe once at app startup
setMediaPipeBasePath('/mediapipe');

function SimpleCameraEye() {
  const {
    metrics,
    animationState,
    isCameraOn,
    hasFace,
    toggleCamera,
    isCalibrating,
    setIsCalibrating,
    calibrationStep,
    handleCalibrationClick,
    CALIBRATION_DOTS,
    showGazePointer,
    setShowGazePointer,
    videoRef,
  } = useSubliminal({ initialIsCameraOn: false, analysisFrequency: 30 });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
      <button type="button" onClick={toggleCamera}>
        {isCameraOn ? 'Turn camera off' : 'Turn camera on'}
      </button>

      <div style={{ width: 400, height: 300 }}>
        <SubliminalEye
          metrics={metrics}
          animationState={animationState}
          isCameraOn={isCameraOn}
          hasFace={hasFace}
          videoRef={videoRef}
          isCalibrating={isCalibrating}
          calibrationStep={calibrationStep}
          handleCalibrationClick={handleCalibrationClick}
          CALIBRATION_DOTS={CALIBRATION_DOTS}
          showGazePointer={showGazePointer}
          setIsCalibrating={setIsCalibrating}
          toggleCamera={toggleCamera}
          scale={2.4}
        />
      </div>
    </div>
  );
}
```

## Quick Start

### Using DynamicEye (no camera, props-based)

```jsx
import { DynamicEye } from 'subliminal-eye';

function App() {
  return (
    <DynamicEye
      size={72}
      isOpen={true}
      isFocused={true}
      gazeX={0.5}
      gazeY={0.5}
    />
  );
}
```

### Using Subliminal (full app with camera)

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

**Important:** When using `Subliminal` or `SubliminalEye`, ensure:
1. MediaPipe files are set up (see step 3 above)
2. Camera permissions are granted
3. The component stays mounted (don't use `display: none` to hide it)

## Documentation

- [Usage Guide](USAGE.md)
- [API Reference](src/index.d.ts)

## Examples

- **[Basic Demo](examples/basic-demo)**: Full Subliminal app with camera and face detection
- **[Embedding Demo](examples/embedding-demo)**: Standalone example showing how to embed `DynamicEye` and `SubliminalProvider` from a GitHub release (includes MediaPipe setup)
- **Babel Catalogue Integration (example below)**: Conceptual example showing how to drive a 3D book from Subliminal signals

To run an example locally:

```bash
cd examples/basic-demo  # or examples/embedding-demo
npm install
npm run dev
```

## License

MIT
