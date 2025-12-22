import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';

// Minimal, DOM-free context implementation for future biometric wiring.
const SubliminalContextInternal = createContext(null);

export const SubliminalProvider = ({ children }) => {
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [gazeX, setGazeX] = useState(0.5);
  const [gazeY, setGazeY] = useState(0.5);
  const [isBlinking, setIsBlinking] = useState(false);
  const [mood, setMood] = useState('neutral');

  const toggleCamera = useCallback(() => {
    setIsCameraOn(prev => !prev);
  }, []);

  const value = useMemo(
    () => ({
      isCameraOn,
      toggleCamera,
      gazeX,
      gazeY,
      isBlinking,
      mood,
      // Expose setters for internal wiring, but they are not part of the
      // public type contract and can evolve over time.
      _setGazeX: setGazeX,
      _setGazeY: setGazeY,
      _setIsBlinking: setIsBlinking,
      _setMood: setMood
    }),
    [isCameraOn, toggleCamera, gazeX, gazeY, isBlinking, mood]
  );

  return (
    <SubliminalContextInternal.Provider value={value}>
      {children}
    </SubliminalContextInternal.Provider>
  );
};

export const useSubliminalContext = () => {
  const ctx = useContext(SubliminalContextInternal);
  if (!ctx) {
    throw new Error('useSubliminalContext must be used within a SubliminalProvider');
  }
  return ctx;
};


