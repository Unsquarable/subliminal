import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';


const Layout = () => {
  const [isWindowFocused, setIsWindowFocused] = useState(true);
  const [biometricState, setBiometricState] = useState({
    isBlinking: false,
    gazeX: 0.5,
    gazeY: 0.5
  });

  useEffect(() => {
    const handleFocus = () => {
      setIsWindowFocused(true);
      setIsCameraOn(true);
    };

    const handleBlur = () => {
      setIsWindowFocused(false);
      setIsCameraOn(false);
    };

    window.addEventListener('focus', handleFocus);
    window.addEventListener('blur', handleBlur);

    // Listen for biometric updates from Reader
    const handleBiometricUpdate = (event) => {
      if (event.detail) {
        setBiometricState(prev => ({
          ...prev,
          ...event.detail
        }));
      }
    };

    window.addEventListener('biometric-update', handleBiometricUpdate);

    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('biometric-update', handleBiometricUpdate);
    };
  }, []);

  const [sidebarExtras, setSidebarExtras] = useState(null);
  const [isCameraOn, setIsCameraOn] = useState(true);

  const toggleCamera = () => {
    setIsCameraOn(prev => !prev);
  };

  return (
    <div className="min-h-screen relative bg-[var(--bg-primary)] overflow-hidden">
      {/* Main Content Area */}
      <main className="w-full h-full">
        <Outlet context={{ setSidebarExtras, isCameraOn, toggleCamera }} />
      </main>
    </div>
  );
};

export default Layout;
