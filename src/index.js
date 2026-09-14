// Core hooks
export { useSubliminal } from './hooks/useSubliminal';
export { usePerceptionText } from './hooks/usePerceptionText';

// Components
export { default as Subliminal } from './components/Subliminal';
export { SubliminalEye } from './components/SubliminalEye';
export { DynamicEyeLogo } from './components/DynamicEyeLogo';
export { MultiSubliminalCanvas } from './components/MultiSubliminalCanvas';
export { PerceptionCaption } from './components/PerceptionCaption';

// Optional UI
export { ControlMenu } from './components/ControlMenu';
export { LayerDebugMenu } from './components/LayerDebugMenu';

// Context (lightweight wrapper, optional)
export { SubliminalProvider, useSubliminalContext } from './context/SubliminalProvider';

// Vision utilities & Multi-tracking
export { createFaceLandmarker, detectFace, setMediaPipeBasePath } from './services/vision/faceLandmarker';
export { MultiFaceTracker, PERSON_PALETTES, computeFaceSignature, computeSignatureSimilarity } from './services/vision/MultiFaceTracker';


