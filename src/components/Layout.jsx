import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { DynamicEyeLogo } from './DynamicEyeLogo';

const Layout = () => {
  const [isWindowFocused, setIsWindowFocused] = useState(true);
  const [biometricState, setBiometricState] = useState({
    isBlinking: false,
    gazeX: 0.5,
    gazeY: 0.5
  });

  useEffect(() => {
    const handleFocus = () => setIsWindowFocused(true);
    const handleBlur = () => setIsWindowFocused(false);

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
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      {/* Left Sidebar Navigation */}
      <aside className="w-64 bg-[var(--bg-secondary)] border-r border-[var(--border)] flex flex-col elevation-1">
        {/* App Logo and Name with Dynamic Eye */}
        <div className="p-6 border-b border-[var(--border)]">
          <div
            onClick={toggleCamera}
            className="flex flex-col items-center gap-3 group cursor-pointer"
            title={isCameraOn ? "Turn Camera Off" : "Turn Camera On"}
          >
            <DynamicEyeLogo
              isFocused={isWindowFocused}
              isBlinking={biometricState.isBlinking}
              gazeX={biometricState.gazeX}
              gazeY={biometricState.gazeY}
              size={72}
              isOpen={isCameraOn}
            />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[var(--accent)] to-purple-400 bg-clip-text text-transparent group-hover:scale-105 transition-transform text-center">
              Immersion
            </h1>
          </div>
        </div>

        {/* Dynamic Sidebar Extras (Theme, Save, etc from Reader) */}
        {sidebarExtras && (
          <div className="p-4 border-b border-[var(--border)] animate-fade-in">
            {sidebarExtras}
          </div>
        )}

        {/* Spacer to push footer to bottom */}
        <div className="flex-1" />


        {/* Footer */}
        <div className="p-4 border-t border-[var(--border)]">
          <p className="text-xs text-[var(--text-secondary)] text-center">
            © 2024 Immersion
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto">
        <Outlet context={{ setSidebarExtras, isCameraOn }} />
      </main>
    </div>
  );
};

export default Layout;
