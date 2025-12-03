import React, { useState, useEffect, useRef } from 'react';
import { useSubliminalEngine, setMediaPipeBasePath } from 'subliminal-eye';
import './App.css';

// Set MediaPipe base path before using any face detection
setMediaPipeBasePath('/mediapipe');

function CameraTest() {
  const {
    isCameraOn,
    toggleCamera,
    metrics,
    hasFace,
    videoRef
  } = useSubliminalEngine({ initialIsCameraOn: false });

  const [logs, setLogs] = useState([]);
  const logContainerRef = useRef(null);

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { timestamp, message, type }]);
  };

  useEffect(() => {
    logContainerRef.current?.scrollTo({
      top: logContainerRef.current.scrollHeight,
      behavior: 'smooth'
    });
  }, [logs]);

  useEffect(() => {
    addLog(`Camera: ${isCameraOn ? 'ON' : 'OFF'}`, isCameraOn ? 'success' : 'info');
  }, [isCameraOn]);

  useEffect(() => {
    if (hasFace) {
      addLog('✅ Face detected!', 'success');
    } else if (isCameraOn) {
      addLog('⏳ Waiting for face...', 'warning');
    }
  }, [hasFace, isCameraOn]);

  useEffect(() => {
    if (metrics) {
      const { gazeX, gazeY, isBlinking, eyelidOpenness } = metrics;
      if (gazeX !== undefined && gazeY !== undefined) {
        addLog(`👁️ Gaze: (${gazeX.toFixed(2)}, ${gazeY.toFixed(2)})`, 'info');
      }
      if (isBlinking) {
        addLog('👁️ Blink detected!', 'info');
      }
    }
  }, [metrics?.gazeX, metrics?.gazeY, metrics?.isBlinking]);

  // Monitor video element
  useEffect(() => {
    if (videoRef?.current) {
      const video = videoRef.current;
      
      const checkVideo = () => {
        if (video) {
          addLog(`📹 Video element: ${video.readyState >= 2 ? 'READY' : 'LOADING'} (state: ${video.readyState})`, 'info');
          addLog(`📹 Video dimensions: ${video.videoWidth}x${video.videoHeight}`, 'info');
          addLog(`📹 Video in DOM: ${document.contains(video)}`, 'info');
        }
      };

      video.addEventListener('loadeddata', () => {
        addLog('✅ Video loaded!', 'success');
        checkVideo();
      });

      video.addEventListener('play', () => {
        addLog('▶️ Video playing!', 'success');
        checkVideo();
      });

      checkVideo();
    }
  }, [videoRef]);

  return (
    <div className="app">
      <header className="header">
        <h1>🎥 Subliminal Camera Test</h1>
        <p>Testing camera access, face recognition, and landmarks</p>
      </header>

      <div className="controls">
        <button
          onClick={toggleCamera}
          className={`camera-button ${isCameraOn ? 'on' : 'off'}`}
        >
          {isCameraOn ? '🛑 Stop Camera' : '📹 Start Camera'}
        </button>

        <div className="status">
          <div className={`status-item ${isCameraOn ? 'active' : ''}`}>
            <span className="label">Camera:</span>
            <span className="value">{isCameraOn ? 'ON' : 'OFF'}</span>
          </div>
          <div className={`status-item ${hasFace ? 'active' : ''}`}>
            <span className="label">Face:</span>
            <span className="value">{hasFace ? 'DETECTED' : 'NOT DETECTED'}</span>
          </div>
        </div>
      </div>

      <div className="metrics">
        <h2>Metrics</h2>
        <div className="metrics-grid">
          {metrics && (
            <>
              <div className="metric">
                <span className="metric-label">Gaze X:</span>
                <span className="metric-value">{metrics.gazeX?.toFixed(3) ?? 'N/A'}</span>
              </div>
              <div className="metric">
                <span className="metric-label">Gaze Y:</span>
                <span className="metric-value">{metrics.gazeY?.toFixed(3) ?? 'N/A'}</span>
              </div>
              <div className="metric">
                <span className="metric-label">Blinking:</span>
                <span className="metric-value">{metrics.isBlinking ? 'YES' : 'NO'}</span>
              </div>
              <div className="metric">
                <span className="metric-label">Eyelid Openness:</span>
                <span className="metric-value">{metrics.eyelidOpenness?.toFixed(3) ?? 'N/A'}</span>
              </div>
              <div className="metric">
                <span className="metric-label">Emotion:</span>
                <span className="metric-value">{metrics.currentEmotion ?? 'N/A'}</span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="logs-container">
        <h2>Logs</h2>
        <div className="logs" ref={logContainerRef}>
          {logs.map((log, index) => (
            <div key={index} className={`log log-${log.type}`}>
              <span className="log-time">{log.timestamp}</span>
              <span className="log-message">{log.message}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hidden video element for MediaPipe processing */}
      <video
        ref={videoRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '1px',
          height: '1px',
          opacity: 0,
          pointerEvents: 'none',
          zIndex: -1
        }}
        autoPlay
        playsInline
        muted
      />
    </div>
  );
}

function App() {
  return <CameraTest />;
}

export default App;

