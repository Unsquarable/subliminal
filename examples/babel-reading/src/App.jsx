import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { DynamicEyeLogo, useSubliminal, setMediaPipeBasePath } from 'subliminal-eye';
// Import actual babel-catalogue components
import { Book } from 'babel-catalogue/components/Book/Book';
import { Scene } from 'babel-catalogue/components/Book/Scene';
import { useBookStore } from 'babel-catalogue/stores/bookStore';

// Configure MediaPipe
setMediaPipeBasePath('/mediapipe');

/**
 * Reading Eye Animation
 * The eye scans across the page, simulating reading
 */
function useReadingAnimation(isReading, speed = 3000) {
  const [gazeX, setGazeX] = useState(0.3);
  const [gazeY, setGazeY] = useState(0.4);
  const lineRef = useRef(0);
  
  useEffect(() => {
    if (!isReading) return;
    
    let animationId;
    let startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const lineProgress = (elapsed % speed) / speed;
      
      // Scan left to right
      const x = 0.2 + lineProgress * 0.6;
      setGazeX(x);
      
      // Move to next line every cycle
      if (lineProgress < 0.05 && elapsed > speed * 0.9) {
        lineRef.current = (lineRef.current + 1) % 8;
        startTime = Date.now();
      }
      
      // Slight vertical variation based on line
      const baseY = 0.35 + lineRef.current * 0.04;
      setGazeY(baseY);
      
      animationId = requestAnimationFrame(animate);
    };
    
    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [isReading, speed]);
  
  return { gazeX, gazeY };
}

/**
 * Bridge between Subliminal and Book
 * Maps head gestures to book actions
 */
function SubliminalBookBridge() {
  const { animationState, hasFace } = useSubliminal();
  const { flipPage, triggerEmotion, setParticleIntensity, openBook } = useBookStore();
  const lastMeaningRef = useRef(null);
  const configAppliedRef = useRef(false);
  
  // Apply configuration once on mount
  useEffect(() => {
    if (configAppliedRef.current) return;
    
    const store = useBookStore.getState();
    
    // Apply all config values from provided configuration
    store.setDimensions({ width: 2, height: 2, depth: 0.6 });
    store.setSpineRotation(0.5);
    store.setTilt(0.2);
    store.setScale(1);
    store.setBothHinges(1.2566370614359172);
    store.setPageColor('#00ffcc');
    store.setPageOpacity(0.15);
    store.setGlowIntensity(1.8);
    store.setCoverColor('#2effd0');
    store.setCoverOpacity(0.1);
    store.setSpineColor('#ffffff');
    store.setFrontCoverText('');
    store.setBackCoverText('');
    store.setCoverTextColor('#939393');
    store.setParticlesEnabled(false);
    store.setParticleIntensity(1);
    store.setPageCount(30);
    store.setCurrentPage(15);
    
    configAppliedRef.current = true;
  }, []);
  
  // Open book when face detected
  useEffect(() => {
    if (hasFace) {
      openBook();
      triggerEmotion('focus');
    }
  }, [hasFace, openBook, triggerEmotion]);
  
  // Map engagement to particle intensity
  useEffect(() => {
    setParticleIntensity(hasFace ? 0.5 : 0.1);
  }, [hasFace, setParticleIntensity]);
  
  // Map head gestures to page flips
  useEffect(() => {
    const meaning = animationState?.parameters?.meaning;
    if (!meaning || meaning === lastMeaningRef.current) return;
    lastMeaningRef.current = meaning;
    
    if (meaning === 'yes') {
      flipPage('forward');
      triggerEmotion('focus');
    } else if (meaning === 'no') {
      flipPage('backward');
      triggerEmotion('drift');
    }
    
    // Reset after debounce
    setTimeout(() => {
      lastMeaningRef.current = null;
    }, 500);
  }, [animationState?.parameters?.meaning, flipPage, triggerEmotion]);
  
  return null;
}

/**
 * Reading Eye Component
 * Positioned above the book, gaze follows the text
 */
function ReadingEye({ subliminal }) {
  const { frontHinge, backHinge, currentPage, pageCount } = useBookStore();
  const isOpen = frontHinge > 0.1 || backHinge > 0.1; // Book is open if hinges are rotated
  const { gazeX, gazeY } = useReadingAnimation(isOpen && subliminal.hasFace);
  
  // Blend camera gaze with reading animation
  const blendedGazeX = subliminal.hasFace 
    ? gazeX * 0.7 + (subliminal.metrics?.gazeX || 0.5) * 0.3
    : 0.5;
  const blendedGazeY = subliminal.hasFace
    ? gazeY * 0.7 + (subliminal.metrics?.gazeY || 0.5) * 0.3
    : 0.5;
  
  const { currentPage, pageCount, frontHinge, backHinge } = useBookStore();
  
  return (
    <div style={{
      position: 'absolute',
      top: '8%',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 10,
      filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.5))',
    }}>
      <DynamicEyeLogo
        size={120}
        isOpen={true}
        isFocused={subliminal.hasFace}
        isBlinking={subliminal.metrics?.isBlinking}
        gazeX={blendedGazeX}
        gazeY={blendedGazeY}
        currentEmotion={subliminal.hasFace ? 'neutral' : 'disengaged'}
        emotionActive={!subliminal.hasFace}
      />
      
      {/* Reading indicator */}
      {isOpen && subliminal.hasFace && (
        <div style={{
          textAlign: 'center',
          marginTop: 8,
          fontSize: 12,
          color: '#888',
          fontFamily: 'monospace',
        }}>
          📖 Reading page {currentPage + 1} / {pageCount || 30}
        </div>
      )}
    </div>
  );
}

/**
 * Control Panel
 */
function Controls({ subliminal }) {
  const { 
    openBook, 
    closeBook, 
    flipPage, 
    currentPage, 
    pageCount,
    frontHinge,
    backHinge
  } = useBookStore();
  
  const isOpen = frontHinge > 0.1 || backHinge > 0.1;
  
  return (
    <div style={{
      position: 'absolute',
      bottom: 20,
      left: 20,
      background: 'rgba(0,0,0,0.7)',
      padding: 16,
      borderRadius: 12,
      fontSize: 13,
      zIndex: 10,
    }}>
      <div style={{ marginBottom: 12, fontWeight: 'bold', color: '#c9a876' }}>
        📚 Babel Reading Demo
      </div>
      
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={subliminal.toggleCamera} style={buttonStyle}>
          {subliminal.isCameraOn ? '📷 Stop' : '📷 Start'}
        </button>
        <button onClick={isOpen ? closeBook : openBook} style={buttonStyle}>
          {isOpen ? '📕 Close' : '📖 Open'}
        </button>
      </div>
      
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={() => flipPage('backward')} style={buttonStyle} disabled={currentPage === 0}>
          ◀ Prev
        </button>
        <span style={{ padding: '8px 12px', color: '#888' }}>
          {currentPage + 1} / {pageCount}
        </span>
        <button onClick={() => flipPage('forward')} style={buttonStyle} disabled={currentPage >= pageCount - 1}>
          Next ▶
        </button>
      </div>
      
      <div style={{ fontSize: 11, color: '#666', lineHeight: 1.5 }}>
        {subliminal.isCameraOn ? (
          subliminal.hasFace ? (
            <>✅ Face detected • Nod to flip forward, shake to go back</>
          ) : (
            <>⏳ Looking for face...</>
          )
        ) : (
          <>📷 Start camera for gesture control</>
        )}
      </div>
      
      <div style={{ fontSize: 10, color: '#444', marginTop: 8, fontFamily: 'monospace' }}>
        Route: <code>http://localhost:5174/</code>
      </div>
    </div>
  );
}

const buttonStyle = {
  padding: '8px 14px',
  background: '#333',
  color: '#fff',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer',
  fontSize: 12,
};

/**
 * Main App
 */
export default function App() {
  const subliminal = useSubliminal({ initialIsCameraOn: false });
  
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#0a0a0f' }}>
      {/* Hidden video element for MediaPipe */}
      <video
        ref={subliminal.videoRef}
        style={{
          position: 'fixed',
          width: 1,
          height: 1,
          opacity: 0,
          pointerEvents: 'none',
        }}
        autoPlay
        playsInline
        muted
      />
      
      {/* Eye above the book */}
      <ReadingEye subliminal={subliminal} />
      
      {/* 3D Book scene using babel-catalogue */}
      <Canvas
        camera={{ position: [0, 2, 6], fov: 45 }}
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <Scene>
          <Book />
        </Scene>
      </Canvas>
      
      {/* Bridge: Subliminal → Book */}
      <SubliminalBookBridge />
      
      {/* Controls */}
      <Controls subliminal={subliminal} />
    </div>
  );
}
