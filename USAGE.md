# Subliminal Eye - Usage Guide

The `subliminal-eye` module provides a flexible way to integrate gaze tracking and an emotive eye avatar into your React applications. You can use the all-in-one component or compose the individual parts for a custom layout.

## 1. All-in-One Usage (Default)

The easiest way to use the library is with the `Subliminal` component. This includes the eye, the camera logic, and the control menus in a default layout.

```jsx
import React, { useState } from 'react';
import { Subliminal } from 'subliminal-eye';

function App() {
  const [isCameraOn, setIsCameraOn] = useState(false);

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Subliminal
        isCameraOn={isCameraOn}
        onCameraToggle={() => setIsCameraOn(!isCameraOn)}
      />
    </div>
  );
}
```

> **Note**: The camera defaults to **ON** and the state is persisted to `localStorage`. You can click on the eye itself to toggle the camera on/off. When you switch windows or tabs, the camera pauses, but automatically resumes when you return (if it was previously on).

## 2. Modular Usage (Custom Layout)

For more control over the layout and styling, you can use the `useSubliminal` hook and the individual components (`SubliminalEye`, `ControlMenu`, `EmotionDebugMenu`).

This allows you to place the eye in one part of your app and the controls in another, or build your own custom controls.

```jsx
import React from 'react';
import { 
  useSubliminal, 
  SubliminalEye, 
  ControlMenu, 
  EmotionDebugMenu 
} from 'subliminal-eye';

function CustomLayoutApp() {
  // 1. Initialize the hook
  const {
    metrics,
    isCameraOn,
    toggleCamera,
    isCalibrating,
    setIsCalibrating,
    calibrationStep,
    handleCalibrationClick,
    resetCalibration,
    showGazePointer,
    setShowGazePointer,
    videoRef,
    setManualEmotion,
    CALIBRATION_DOTS
  } = useSubliminal({
    initialIsCameraOn: false,
    analysisFrequency: 30
  });

  return (
    <div className="my-custom-layout">
      
      {/* 2. The Eye Component - Place it anywhere */}
      <div className="eye-container" style={{ width: '500px', height: '500px' }}>
        <SubliminalEye
          metrics={metrics}
          isCameraOn={isCameraOn}
          videoRef={videoRef}
          isCalibrating={isCalibrating}
          calibrationStep={calibrationStep}
          handleCalibrationClick={handleCalibrationClick}
          CALIBRATION_DOTS={CALIBRATION_DOTS}
          showGazePointer={showGazePointer}
          setIsCalibrating={setIsCalibrating}
          toggleCamera={toggleCamera} // Make the eye clickable
          scale={2} // Optional: Adjust scale
        />
      </div>

      {/* 3. The Controls - Can be placed in a sidebar, header, etc. */}
      <div className="sidebar">
        <h3>Controls</h3>
        <ControlMenu
          isCameraOn={isCameraOn}
          toggleCamera={toggleCamera}
          showGazePointer={showGazePointer}
          setShowGazePointer={setShowGazePointer}
          setIsCalibrating={setIsCalibrating}
          resetCalibration={resetCalibration}
        />
        
        <h3>Debug Emotions</h3>
        <EmotionDebugMenu setManualEmotion={setManualEmotion} />
      </div>

    </div>
  );
}
```

## 3. Building Custom Controls

You don't have to use the provided `ControlMenu`. You can build your own UI using the values and functions returned by `useSubliminal`.

```jsx
const { isCameraOn, toggleCamera, metrics } = useSubliminal();

return (
  <div>
    <button onClick={toggleCamera}>
      {isCameraOn ? 'Stop Tracking' : 'Start Tracking'}
    </button>
    
    <div>
      <p>Attention: {metrics.attentionScore}</p>
      <p>Emotion: {metrics.currentEmotion}</p>
    </div>
  </div>
);
```

## 4. Minimal camera embedding with an external button

If you just want a **single eye and a button** (no menus) in a host app, use the engine hook plus `SubliminalEye`. This mirrors the `/simple-camera` example in the main repo.

```tsx
import React from 'react';
import {
  useSubliminalEngine,
  SubliminalEye,
  setMediaPipeBasePath,
} from 'subliminal-eye';

// 1. Configure MediaPipe once at app startup
setMediaPipeBasePath('/mediapipe');

export function SimpleCameraEye() {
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
  } = useSubliminalEngine({
    initialIsCameraOn: false,
    analysisFrequency: 30,
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        height: '100vh',
      }}
    >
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

Key reliability points for embedding:

- **Always-mounted video**: `SubliminalEye` internally renders the hidden `<video ref={videoRef} />`, so you don't need a separate video element in your layout. Just keep the component mounted.
- **User gesture for camera**: The external button calls `toggleCamera()` to satisfy browser requirements for `getUserMedia`.
- **Engine owns the camera lifecycle**: Your app only flips `isCameraOn` via `toggleCamera`; the hook starts/stops the stream and runs MediaPipe/analytics.
