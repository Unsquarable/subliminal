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

> **Note**: The camera defaults to **OFF** (`initialIsCameraOn: false`) and the user's preference is persisted to `localStorage`. You can click on the eye itself to toggle the camera on/off. When you switch windows or tabs, the camera pauses, and automatically resumes when you return (if it was previously on).

## 2. Modular Usage (Custom Layout)

For more control over the layout and styling, you can use the `useSubliminal` hook and the individual components (`SubliminalEye`, `ControlMenu`, `LayerDebugMenu`).

This allows you to place the eye in one part of your app and the controls in another, or build your own custom controls.

```jsx
import React from 'react';
import { 
  useSubliminal, 
  SubliminalEye, 
  ControlMenu, 
  LayerDebugMenu 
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
        
        <h3>Debug Layers</h3>
        <LayerDebugMenu setManualEmotion={setManualEmotion} />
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
  useSubliminal,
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
  } = useSubliminal({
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

---

## 5. Multi-Person Spatial Tracking & Staging (v1.1.0)

When multiple people appear in front of the camera, `subliminal-eye` automatically detects up to 4 individuals, assigning each person a distinct color palette, discrete stage slot, and depth hierarchy:

```jsx
import React from 'react';
import { useSubliminal, MultiSubliminalCanvas } from 'subliminal-eye';

export function MultiPersonApp() {
  const {
    isCameraOn,
    isTracked,
    trackedPeople,
    animationState,
    videoRef
  } = useSubliminal({ initialIsCameraOn: true });

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', background: '#08080c' }}>
      <video ref={videoRef} style={{ display: 'none' }} playsInline muted autoPlay />
      
      <MultiSubliminalCanvas
        trackedPeople={trackedPeople}
        isCameraOn={isCameraOn}
        isTracked={isTracked}
        animationState={animationState}
      />
    </div>
  );
}
```

### Depth & Staging Characteristics:
- **Foreground / Background**: The closest person sets the baseline scale ($1.0\times$) and highest Z-index (`50`). Background people scale proportionally ($0.75\times - 0.90\times$) with subtle depth shadows.
- **Zero-Overlap Staging**: Discrete stage slots maintain generous horizontal separation (e.g., 24% and 76% for pairs).
- **2.5s Calm Ease**: Repositioning and depth swaps interpolate over an ultra-slow, peaceful 2.5-second cubic-bezier curve.

### Disabling Spawning (Classic Single-Eye Modality):

When embedding `subliminal-eye` into applications where only one central eye is desired (e.g. single-user reading or embedded avatars):

#### A. In `<Subliminal />` Component:
```jsx
// Disable spawning and force classic single central eye
<Subliminal isCameraOn={true} enableMultiTrack={false} />
// or using the mode prop:
<Subliminal isCameraOn={true} mode="classic" />
```

#### B. In `useSubliminal` Hook:
```jsx
const subliminal = useSubliminal({
  initialIsCameraOn: true,
  enableMultiTrack: false, // or mode: 'classic'
});

// Dynamic toggle available anytime:
subliminal.setEnableMultiTrack(false); // switches to classic
subliminal.setMode('classic');         // alias
```

#### C. In `<SubliminalEye />` Component:
```jsx
<SubliminalEye
  {...subliminal}
  enableMultiTrack={false} // guarantees classic single eye
/>
```

---

## 6. Real-Time Perception Text Feedback

Generate natural non-verbal captions from biometric reactions:

```jsx
import React from 'react';
import { useSubliminal, usePerceptionText, PerceptionCaption } from 'subliminal-eye';

export function PerceptionApp() {
  const subliminal = useSubliminal({ initialIsCameraOn: true });
  const perception = usePerceptionText({
    orchestrator: subliminal.orchestrator,
    animationState: subliminal.animationState,
    isCameraOn: subliminal.isCameraOn,
    isTracked: subliminal.isTracked,
    hasFace: subliminal.hasFace,
    enabled: true
  });

  return (
    <div>
      {perception?.text && (
        <PerceptionCaption
          text={perception.text}
          category={perception.category}
          isThinking={perception.isThinking}
        />
      )}
    </div>
  );
}
```

---

## 7. Person Re-Identification & Audience Change Callbacks (v1.2.0)

Subliminal Eye v1.2.0 introduces **3D Geometric Face Fingerprinting**, a **60-second Ghost Memory cache**, and **Audience Lifecycle Events**.

### A. Lifecycle Callbacks on `<Subliminal />`

```jsx
import React from 'react';
import { Subliminal } from 'subliminal-eye';

export function InteractiveAudience() {
  return (
    <Subliminal
      isCameraOn={true}
      enableMultiTrack={true}
      enableReIdentification={true}
      ghostTtlMs={60000} // 60s memory retention for returning visitors
      
      // Unified event stream for any audience transition:
      onPersonChange={(event) => {
        const { type, person, previousPerson, trackedPeople, timestamp } = event;
        console.log(`Audience Event [${type}]:`, person?.id);
      }}

      // Specific event hooks:
      onPersonEnter={(person, allPeople) => {
        console.log(`New arrival: ${person.id} assigned palette ${person.palette.name}`);
      }}
      onPersonLeave={(person, allPeople) => {
        console.log(`Departed: ${person.id} moved to ghost memory`);
      }}
      onPersonReidentified={(person, allPeople) => {
        console.log(`Re-identified returning user: ${person.id} recovered palette ${person.palette.name}`);
      }}
      onMainPersonChange={(mainPerson, prevPerson) => {
        console.log(`Focus eye shifted from ${prevPerson?.id} to ${mainPerson?.id}`);
      }}
    />
  );
}
```

### B. Accessing Re-Identification Memory with `useSubliminal`

```jsx
import { useSubliminal } from 'subliminal-eye';

function CustomComponent() {
  const {
    trackedPeople,      // Currently active on-screen people
    mainPerson,         // Primary focus person (closest / center)
    getGhostPeople,     // Currently cached ghost profiles within 60s window
    getKnownPeople,     // Combined active + ghost identities
    forgetPerson,       // Remove a person from memory: forgetPerson('person_0')
    clearGhostMemory    // Wipe ghost cache
  } = useSubliminal({
    enableReIdentification: true,
    ghostTtlMs: 60000
  });

  return (
    <div>
      <p>Active Audience Count: {trackedPeople.length}</p>
      <p>Focused User ID: {mainPerson?.id ?? 'None'}</p>
      <p>Ghost Profiles in Cache: {getGhostPeople().length}</p>
      <button onClick={clearGhostMemory}>Reset Re-ID Memory</button>
    </div>
  );
}
```

### C. Low-Level 3D Face Signature Utilities

You can extract and compare facial proportion vectors directly:

```js
import { computeFaceSignature, computeSignatureSimilarity } from 'subliminal-eye';

// landmarks: 478 MediaPipe points, metrics: { cx, cy, width, height, area }
const sigA = computeFaceSignature(personA.landmarks, personA.metrics);
const sigB = computeFaceSignature(personB.landmarks, personB.metrics);

const similarity = computeSignatureSimilarity(sigA, sigB); // 0.0 to 1.0
console.log('Facial similarity:', similarity > 0.85 ? 'Same Person' : 'Different Person');
```

