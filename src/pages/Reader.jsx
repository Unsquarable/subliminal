import React, { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import { getBook, getBookTextUrl, fetchBookContent } from '../services/gutendex';
import { createFaceLandmarker, detectFace } from '../services/vision/faceLandmarker';
import { metricsEngine } from '../services/metrics/engine';
import { saveSession } from '../services/storage';
import { Loader2, AlertCircle, Save, Bookmark, ArrowLeft, Settings, MoreVertical } from 'lucide-react';
import { LineGraph, CompactMetricCard } from '../components/MetricComponents';
import ReadingContent from '../components/ReadingContent';

const Reader = () => {
    const { bookId } = useParams();
    const navigate = useNavigate();
    const [book, setBook] = useState(null);
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [metrics, setMetrics] = useState({
        attentionScore: 0,
        tirednessScore: 0,
        focusState: 'Initializing...',
        blinkRate: 0,
        heartRate: 0,
        stressLevel: 0,
        leftPupilDilation: 0,
        rightPupilDilation: 0,
        avgPupilDilation: 0,
        gazeX: 0,
        gazeY: 0,
        currentEmotion: 'Neutral',
        emotionConfidence: 0
    });
    const [emotionDebug, setEmotionDebug] = useState({
        scores: {},
        features: {},
        movements: {}
    });
    const [emotionDetailsExpanded, setEmotionDetailsExpanded] = useState(false);
    const [graphsExpanded, setGraphsExpanded] = useState(false);

    // Calibration State
    const [isCalibrating, setIsCalibrating] = useState(false);
    const [calibrationStep, setCalibrationStep] = useState(0);
    const [calibrationPoints, setCalibrationPoints] = useState([]);
    const [calibrationMapping, setCalibrationMapping] = useState(null);
    const [calibrationWindowSize, setCalibrationWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

    // 9-Point Grid for Calibration (Percentages)
    const CALIBRATION_DOTS = [
        { x: 10, y: 10 }, { x: 50, y: 10 }, { x: 90, y: 10 },
        { x: 10, y: 50 }, { x: 50, y: 50 }, { x: 90, y: 50 },
        { x: 10, y: 90 }, { x: 50, y: 90 }, { x: 90, y: 90 }
    ];
    const [showSidebar, setShowSidebar] = useState(true);
    const [fontSize, setFontSize] = useState(() => {
        const saved = localStorage.getItem('reader_fontSize');
        return saved ? Number(saved) : 18;
    });
    const [readingWidth, setReadingWidth] = useState(() => {
        const saved = localStorage.getItem('reader_readingWidth');
        return saved ? Number(saved) : 48;
    });
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem('reader_theme');
        return saved || 'light';
    }); // 'light', 'dark', 'sepia'
    const [isPageFocused, setIsPageFocused] = useState(true);
    const [heartRateHistory, setHeartRateHistory] = useState([]);
    const [blinkRateHistory, setBlinkRateHistory] = useState([]);
    const [zoomStyle, setZoomStyle] = useState({ transform: 'scale(1) translate(0px, 0px)' });
    const zoomSmoothRef = useRef({ scale: 1, x: 0, y: 0 });

    // Handle Window Focus for robust detection
    useEffect(() => {
        const handleFocus = () => setIsPageFocused(true);
        const handleBlur = () => setIsPageFocused(false);

        window.addEventListener('focus', handleFocus);
        window.addEventListener('blur', handleBlur);

        return () => {
            window.removeEventListener('focus', handleFocus);
            window.removeEventListener('blur', handleBlur);
        };
    }, []);

    const sessionDataRef = useRef({
        sessionId: crypto.randomUUID(),
        bookId,
        startTime: new Date().toISOString(),
        deviceInfo: {
            screenSize: { width: window.screen.width, height: window.screen.height },
            windowSize: { width: window.innerWidth, height: window.innerHeight }
        },
        paragraphSummaries: {}, // Paragraph-level summaries with weighted metrics
        events: []
    });

    // Track current paragraph for live metric accumulation
    const currentParagraphRef = useRef({
        index: null,
        startTime: null,
        lastUpdateTime: null,
        hitCount: 0,
        metricsAccumulator: {
            attention: [],
            stress: [],
            emotions: {},
            pupilLeft: [],
            pupilRight: [],
            blinkRate: [],
            heartRate: []
        }
    });
    const requestRef = useRef(null);
    const videoRef = useRef(null);
    const compositionCanvasRef = useRef(null);
    const faceMeshCanvasRef = useRef(null);
    const leftEyeCanvasRef = useRef(null);
    const rightEyeCanvasRef = useRef(null);
    const debugMeshCanvasRef = useRef(null);
    const scrollContainerRef = useRef(null);
    const contentRef = useRef(null);
    const readingContentRef = useRef(null);
    const lastVideoTimeRef = useRef(-1);
    const lastDataPointTimeRef = useRef(0);
    const lastHistoryUpdateRef = useRef(0);
    const lastEmotionUpdateRef = useRef(0);
    const lastFrameTimeRef = useRef(0);

    const { setSidebarExtras, isCameraOn } = useOutletContext();

    // Inject Reading Controls into Sidebar
    useEffect(() => {
        if (setSidebarExtras) {
            setSidebarExtras(
                <div className="space-y-4 p-4 border-t border-[var(--border)]">
                    {/* Font Size Slider */}
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-[var(--text-primary)]">Font Size</label>
                            <span className="text-xs text-[var(--text-secondary)] font-mono">{fontSize}px</span>
                        </div>
                        <input
                            type="range"
                            min="12"
                            max="32"
                            value={fontSize}
                            onChange={(e) => setFontSize(Number(e.target.value))}
                            className="w-full h-2 bg-[var(--bg-tertiary)] rounded-lg appearance-none cursor-pointer slider"
                        />
                    </div>

                    {/* Reading Width Slider */}
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-[var(--text-primary)]">Reading Width</label>
                            <span className="text-xs text-[var(--text-secondary)] font-mono">{readingWidth}ch</span>
                        </div>
                        <input
                            type="range"
                            min="40"
                            max="80"
                            value={readingWidth}
                            onChange={(e) => setReadingWidth(Number(e.target.value))}
                            className="w-full h-2 bg-[var(--bg-tertiary)] rounded-lg appearance-none cursor-pointer slider"
                        />
                    </div>

                    {/* Theme Toggle */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--text-primary)]">Theme</label>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setTheme('light')}
                                className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all ${theme === 'light'
                                    ? 'bg-[var(--accent)] text-[#1e293b] hover:text-white'
                                    : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:bg-[var(--border)]'
                                    }`}
                            >
                                Light
                            </button>
                            <button
                                onClick={() => setTheme('dark')}
                                className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all ${theme === 'dark'
                                    ? 'bg-[var(--accent)] text-[#1e293b] hover:text-white'
                                    : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:bg-[var(--border)]'
                                    }`}
                            >
                                Dark
                            </button>
                            <button
                                onClick={() => setTheme('sepia')}
                                className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all ${theme === 'sepia'
                                    ? 'bg-[var(--accent)] text-[#1e293b] hover:text-white'
                                    : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:bg-[var(--border)]'
                                    }`}
                            >
                                Sepia
                            </button>
                        </div>
                    </div>
                    {/* Calibration Button */}
                    <div className="pt-6">
                        <button
                            onClick={() => {
                                setIsCalibrating(true);
                                setCalibrationStep(0);
                                setCalibrationPoints([]);
                            }}
                            className="w-full py-1.5 px-3 bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-2"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                            Calibrate Gaze
                        </button>
                    </div>
                </div>
            );
        }

        return () => {
            if (setSidebarExtras) {
                setSidebarExtras(null);
            }
        };
    }, [setSidebarExtras, fontSize, readingWidth, theme]);

    // Load Book & Restore Progress
    useEffect(() => {
        const loadBook = async () => {
            try {
                setLoading(true);

                // Use embedded test book to avoid CORS issues
                const { TEST_BOOK } = await import('../services/testBook');

                setBook({
                    id: TEST_BOOK.id,
                    title: TEST_BOOK.title,
                    authors: TEST_BOOK.authors
                });
                sessionDataRef.current.bookTitle = TEST_BOOK.title;

                // Parse content into proper paragraphs
                const parsedContent = parseContentIntoParagraphs(TEST_BOOK.content);
                setContent(parsedContent);

                // Restore scroll position
                const savedProgress = localStorage.getItem(`reading_progress_${bookId}`);
                if (savedProgress && scrollContainerRef.current) {
                    setTimeout(() => {
                        if (scrollContainerRef.current) {
                            scrollContainerRef.current.scrollTop = parseInt(savedProgress, 10);
                        }
                    }, 100);
                }
            } catch (err) {
                console.error(err);
                setError(err.message || 'Failed to load book content');
            } finally {
                setLoading(false);
            }
        };

        loadBook();
    }, [bookId]);

    // Save Progress on Scroll
    const handleScroll = (e) => {
        const scrollTop = e.target.scrollTop;
        localStorage.setItem(`reading_progress_${bookId}`, scrollTop);
    };

    // Webcam and Vision Setup
    useEffect(() => {
        let stream = null;
        let animationFrameId = null;

        const startVision = async () => {
            if (!isPageFocused || !isCameraOn) return; // Don't start if not focused or camera off

            try {
                await createFaceLandmarker();

                stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.onloadeddata = predictWebcam;
                }
            } catch (err) {
                console.error('Error starting vision:', err);
                setMetrics(prev => ({ ...prev, focusState: 'Camera Error' }));
            }
        };

        if (isPageFocused && isCameraOn) {
            startVision();
        } else {
            // Stop everything if not focused or camera turned off
            if (videoRef.current && videoRef.current.srcObject) {
                const tracks = videoRef.current.srcObject.getTracks();
                tracks.forEach(track => track.stop());
                videoRef.current.srcObject = null;
            }
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
                requestRef.current = null;
            }
        }

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
            }
            // Finalize current paragraph and auto-save session on unmount
            finalizeParagraphSummary();
            if (Object.keys(sessionDataRef.current.paragraphSummaries).length > 0) {
                saveSession(sessionDataRef.current).catch(err => console.error("Auto-save failed:", err));
            }
        };
    }, [isPageFocused, isCameraOn]);

    const predictWebcam = async () => {
        if (!videoRef.current || !isPageFocused || !isCameraOn) return;

        // Ensure video is ready
        if (videoRef.current.readyState < 2) {
            requestRef.current = requestAnimationFrame(predictWebcam);
            return;
        }

        const startTimeMs = performance.now();

        // Throttle to 15fps (66ms between frames) for better performance
        if (startTimeMs - lastFrameTimeRef.current < 66) {
            requestRef.current = requestAnimationFrame(predictWebcam);
            return;
        }
        lastFrameTimeRef.current = startTimeMs;
        if (videoRef.current.currentTime !== lastVideoTimeRef.current) {
            lastVideoTimeRef.current = videoRef.current.currentTime;

            // Face Detection only (no virtual background)

            // Face Detection
            const result = detectFace(videoRef.current, startTimeMs);

            if (result) {
                // Only process metrics when page is focused
                if (isPageFocused) {
                    const newMetrics = metricsEngine.process(result, startTimeMs, null);

                    // Apply Calibration if available
                    let calibratedGazeX = newMetrics.gazeX;
                    let calibratedGazeY = newMetrics.gazeY;

                    if (calibrationMapping) {
                        // Map raw gaze (which might be limited range) to full screen using calibration bounds
                        const rawX = newMetrics.gazeX;
                        const rawY = newMetrics.gazeY;

                        // Normalize based on calibration min/max (0-1 range)
                        const normX = (rawX - calibrationMapping.minX) / (calibrationMapping.maxX - calibrationMapping.minX);
                        const normY = (rawY - calibrationMapping.minY) / (calibrationMapping.maxY - calibrationMapping.minY);

                        // Map to current screen size - this already handles resize
                        // because we're using current window.innerWidth/Height
                        calibratedGazeX = normX * window.innerWidth;
                        calibratedGazeY = normY * window.innerHeight;
                    }

                    // Combine all metrics updates into one object first
                    let updatedMetrics = {
                        attentionScore: newMetrics.attentionScore,
                        tirednessScore: newMetrics.tirednessScore,
                        focusState: newMetrics.focusState,
                        blinkRate: newMetrics.blinkCount,
                        heartRate: newMetrics.heartRate,
                        stressLevel: newMetrics.stressLevel,
                        oxygenation: newMetrics.oxygenation || 98,
                        leftPupilDilation: newMetrics.leftPupilDilation,
                        rightPupilDilation: newMetrics.rightPupilDilation,
                        avgPupilDilation: newMetrics.avgPupilDilation,
                        gazeX: calibratedGazeX || 0,
                        gazeY: calibratedGazeY || 0,
                        rawGazeX: newMetrics.gazeX, // Keep raw for debugging/calibration
                        rawGazeY: newMetrics.gazeY
                    };
                    // console.log('Metrics updated', updatedMetrics);

                    // Dispatch biometric update for dynamic eye logo
                    // Normalize gaze coordinates (0-1 range)
                    const normalizedGazeX = Math.max(0, Math.min(1, (newMetrics.gazeX || window.innerWidth / 2) / window.innerWidth));
                    const normalizedGazeY = Math.max(0, Math.min(1, (newMetrics.gazeY || window.innerHeight / 2) / window.innerHeight));

                    window.dispatchEvent(new CustomEvent('biometric-update', {
                        detail: {
                            isBlinking: newMetrics.raw?.blinkScore > 0.5 || false,
                            gazeX: normalizedGazeX,
                            gazeY: normalizedGazeY
                        }
                    }));

                    // Update history graphs (Throttled to 1Hz - once per second)
                    const now = Date.now();
                    if (now - lastHistoryUpdateRef.current > 1000) {
                        lastHistoryUpdateRef.current = now;

                        if (newMetrics.heartRate > 0) {
                            setHeartRateHistory(prev => {
                                const updated = [...prev, newMetrics.heartRate];
                                return updated.slice(-60);
                            });
                        }

                        if (newMetrics.blinkRatePerMin !== undefined) {
                            setBlinkRateHistory(prev => {
                                const updated = [...prev, newMetrics.blinkRatePerMin];
                                return updated.slice(-60);
                            });
                        }
                    }

                    // Extract and draw eye regions & Detect Emotion
                    if (result.faceLandmarks && result.faceLandmarks.length > 0 && videoRef.current) {
                        const landmarks = result.faceLandmarks[0];
                        const videoWidth = videoRef.current.videoWidth;
                        const videoHeight = videoRef.current.videoHeight;

                        // Detect emotion
                        const emotionResult = detectEmotion(landmarks, videoWidth, videoHeight);

                        // Add emotion to updated metrics
                        updatedMetrics.currentEmotion = emotionResult.emotion;
                        updatedMetrics.emotionConfidence = emotionResult.confidence;

                        // Update Emotion Debug (Throttled to 10Hz - every 100ms)
                        if (now - lastEmotionUpdateRef.current > 100) {
                            lastEmotionUpdateRef.current = now;
                            setEmotionDebug({
                                scores: emotionResult.scores,
                                features: emotionResult.features,
                                movements: emotionResult.movements
                            });
                        }

                        // Finally update all metrics state at once
                        setMetrics(prev => ({
                            ...prev,
                            ...updatedMetrics
                        }));

                        const eyeRegions = metricsEngine.getEyeRegions(landmarks, videoWidth, videoHeight);

                        // Draw left eye
                        if (leftEyeCanvasRef.current && eyeRegions.left) {
                            const canvas = leftEyeCanvasRef.current;
                            const ctx = canvas.getContext('2d');
                            canvas.width = 100;
                            canvas.height = 100;

                            // Draw cropped eye region
                            ctx.save();
                            ctx.scale(-1, 1); // Mirror horizontally
                            ctx.drawImage(
                                videoRef.current,
                                eyeRegions.left.x, eyeRegions.left.y, eyeRegions.left.width, eyeRegions.left.height,
                                -100, 0, 100, 100
                            );
                            ctx.restore();

                            // Draw pupil highlight with dynamic dilation
                            const dilationRadius = 10 + (newMetrics.leftPupilDilation / 100) * 25;
                            ctx.strokeStyle = '#a855f7';
                            ctx.lineWidth = 2;
                            ctx.fillStyle = 'rgba(168, 85, 247, 0.2)';
                            ctx.beginPath();
                            ctx.arc(50, 50, dilationRadius, 0, 2 * Math.PI);
                            ctx.fill();
                            ctx.stroke();
                        }

                        // Draw right eye
                        if (rightEyeCanvasRef.current && eyeRegions.right) {
                            const canvas = rightEyeCanvasRef.current;
                            const ctx = canvas.getContext('2d');
                            canvas.width = 100;
                            canvas.height = 100;

                            // Draw cropped eye region
                            ctx.save();
                            ctx.scale(-1, 1); // Mirror horizontally
                            ctx.drawImage(
                                videoRef.current,
                                eyeRegions.right.x, eyeRegions.right.y, eyeRegions.right.width, eyeRegions.right.height,
                                -100, 0, 100, 100
                            );
                            ctx.restore();

                            // Draw pupil highlight with dynamic dilation
                            const dilationRadius = 10 + (newMetrics.rightPupilDilation / 100) * 25;
                            ctx.strokeStyle = '#a855f7';
                            ctx.lineWidth = 2;
                            ctx.fillStyle = 'rgba(168, 85, 247, 0.2)';
                            ctx.beginPath();
                            ctx.arc(50, 50, dilationRadius, 0, 2 * Math.PI);
                            ctx.fill();
                            ctx.stroke();
                        }

                        // Calculate Face Zoom
                        // Get bounding box of face
                        let minX = 1, minY = 1, maxX = 0, maxY = 0;
                        landmarks.forEach(pt => {
                            if (pt.x < minX) minX = pt.x;
                            if (pt.x > maxX) maxX = pt.x;
                            if (pt.y < minY) minY = pt.y;
                            if (pt.y > maxY) maxY = pt.y;
                        });

                        // Calculate center and size
                        const faceCenterX = (minX + maxX) / 2;
                        const faceCenterY = (minY + maxY) / 2;
                        const faceWidth = maxX - minX;
                        const faceHeight = maxY - minY;

                        // Target zoom: face should take up about 50% of the view height
                        // Base scale on face height relative to frame (which is 1.0)
                        // If face is 0.2 (20%) of height, we want to scale up.
                        // Target size = 0.5. Scale = Target / Actual = 0.5 / faceHeight
                        const targetScale = Math.min(2.5, Math.max(1.2, 0.55 / Math.max(faceHeight, 0.1)));

                        // Calculate translation to center the face
                        // We want faceCenterX to move to 0.5 (center)
                        // Delta = 0.5 - faceCenterX
                        // But with scaling, translation is different.
                        // CSS Transform Origin is usually center (50% 50%).
                        // Translate needs to compensate for the offset from center.
                        const offsetX = (0.5 - faceCenterX) * 100; // % offset
                        const offsetY = (0.5 - faceCenterY) * 100; // % offset

                        // Smooth smoothing
                        const alpha = 0.1; // Smoothing factor
                        zoomSmoothRef.current.scale = zoomSmoothRef.current.scale * (1 - alpha) + targetScale * alpha;
                        zoomSmoothRef.current.x = zoomSmoothRef.current.x * (1 - alpha) + offsetX * alpha;
                        zoomSmoothRef.current.y = zoomSmoothRef.current.y * (1 - alpha) + offsetY * alpha;

                        setZoomStyle({
                            transform: `scaleX(-1) scale(${zoomSmoothRef.current.scale}) translate(${zoomSmoothRef.current.x}%, ${zoomSmoothRef.current.y}%)`,
                            transition: 'transform 0.1s linear'
                        });
                    }

                    // Draw face mesh on camera feed canvas
                    if (faceMeshCanvasRef.current && result.faceLandmarks && result.faceLandmarks.length > 0 && videoRef.current) {
                        const canvas = faceMeshCanvasRef.current;
                        const ctx = canvas.getContext('2d');
                        const videoWidth = videoRef.current.videoWidth;
                        const videoHeight = videoRef.current.videoHeight;

                        // Set canvas size to match video
                        canvas.width = videoWidth;
                        canvas.height = videoHeight;

                        // Clear previous frame
                        ctx.clearRect(0, 0, canvas.width, canvas.height);

                        const landmarks = result.faceLandmarks[0];

                        // Calculate scale factors - should be 1 if canvas matches video
                        const scaleX = 1;
                        const scaleY = 1;

                        // Draw face mesh - key landmarks
                        ctx.strokeStyle = 'rgba(168, 85, 247, 0.8)'; // Purple with higher opacity
                        ctx.lineWidth = 2; // Thicker lines
                        ctx.fillStyle = 'rgba(168, 85, 247, 0.8)';

                        // Draw face contour (key points around face)
                        const faceOval = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109];

                        ctx.beginPath();
                        faceOval.forEach((idx, i) => {
                            if (landmarks[idx]) {
                                const x = landmarks[idx].x * videoWidth * scaleX;
                                const y = landmarks[idx].y * videoHeight * scaleY;
                                if (i === 0) {
                                    ctx.moveTo(x, y);
                                } else {
                                    ctx.lineTo(x, y);
                                }
                            }
                        });
                        ctx.closePath();
                        ctx.stroke();

                        // Draw eyes outline
                        const leftEye = [33, 160, 159, 158, 157, 173, 133, 155, 154, 153, 145, 144, 163, 7];
                        const rightEye = [362, 385, 386, 387, 388, 466, 263, 249, 390, 373, 374, 380, 381, 382];

                        [leftEye, rightEye].forEach(eye => {
                            ctx.beginPath();
                            eye.forEach((idx, i) => {
                                if (landmarks[idx]) {
                                    const x = landmarks[idx].x * videoWidth * scaleX;
                                    const y = landmarks[idx].y * videoHeight * scaleY;
                                    if (i === 0) {
                                        ctx.moveTo(x, y);
                                    } else {
                                        ctx.lineTo(x, y);
                                    }
                                }
                            });
                            ctx.closePath();
                            ctx.stroke();
                        });

                        // Draw lips outline
                        const lips = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146];
                        ctx.beginPath();
                        lips.forEach((idx, i) => {
                            if (landmarks[idx]) {
                                const x = landmarks[idx].x * videoWidth * scaleX;
                                const y = landmarks[idx].y * videoHeight * scaleY;
                                if (i === 0) {
                                    ctx.moveTo(x, y);
                                } else {
                                    ctx.lineTo(x, y);
                                }
                            }
                        });
                        ctx.closePath();
                        ctx.stroke();

                        // Draw iris centers as points
                        const irisCenters = [468, 473]; // Left and right iris
                        irisCenters.forEach(idx => {
                            if (landmarks[idx]) {
                                const x = landmarks[idx].x * videoWidth * scaleX;
                                const y = landmarks[idx].y * videoHeight * scaleY;
                                ctx.beginPath();
                                ctx.arc(x, y, 3, 0, 2 * Math.PI);
                                ctx.fill();
                            }
                        });
                    }

                    // Also draw to debug canvas
                    if (debugMeshCanvasRef.current && result.faceLandmarks && result.faceLandmarks.length > 0 && videoRef.current) {
                        const debugCanvas = debugMeshCanvasRef.current;
                        const debugCtx = debugCanvas.getContext('2d');
                        const videoWidth = videoRef.current.videoWidth;
                        const videoHeight = videoRef.current.videoHeight;

                        // Make canvas square (matching display aspect ratio)
                        const canvasSize = 500; // Fixed square size
                        debugCanvas.width = canvasSize;
                        debugCanvas.height = canvasSize;

                        // Clear previous frame
                        debugCtx.clearRect(0, 0, debugCanvas.width, debugCanvas.height);

                        const landmarks = result.faceLandmarks[0];

                        // Calculate face bounding box for centering and scaling
                        let minX = 1, minY = 1, maxX = 0, maxY = 0;
                        landmarks.forEach(pt => {
                            if (pt.x < minX) minX = pt.x;
                            if (pt.x > maxX) maxX = pt.x;
                            if (pt.y < minY) minY = pt.y;
                            if (pt.y > maxY) maxY = pt.y;
                        });

                        const faceWidth = maxX - minX;
                        const faceHeight = maxY - minY;
                        const faceCenterX = (minX + maxX) / 2;
                        const faceCenterY = (minY + maxY) / 2;

                        // Calculate scale to make face fill ~80% of canvas
                        const targetFillRatio = 0.8;
                        const scale = Math.min(
                            (canvasSize * targetFillRatio) / (faceWidth * videoWidth),
                            (canvasSize * targetFillRatio) / (faceHeight * videoHeight)
                        );

                        // Calculate translation to center the face
                        const offsetX = canvasSize / 2 - (faceCenterX * videoWidth * scale);
                        const offsetY = canvasSize / 2 - (faceCenterY * videoHeight * scale);

                        // Apply transform
                        debugCtx.save();
                        debugCtx.translate(offsetX, offsetY);
                        debugCtx.scale(scale, scale);

                        // Draw face mesh - key landmarks
                        debugCtx.strokeStyle = 'rgba(168, 85, 247, 0.8)';
                        debugCtx.lineWidth = 3 / scale; // Adjust line width for scaling
                        debugCtx.fillStyle = 'rgba(168, 85, 247, 0.8)';

                        // Draw face contour
                        const faceOval = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109];

                        debugCtx.beginPath();
                        faceOval.forEach((idx, i) => {
                            if (landmarks[idx]) {
                                const x = landmarks[idx].x * videoWidth;
                                const y = landmarks[idx].y * videoHeight;
                                if (i === 0) {
                                    debugCtx.moveTo(x, y);
                                } else {
                                    debugCtx.lineTo(x, y);
                                }
                            }
                        });
                        debugCtx.closePath();
                        debugCtx.stroke();

                        // Draw eyes outline
                        const leftEye = [33, 160, 159, 158, 157, 173, 133, 155, 154, 153, 145, 144, 163, 7];
                        const rightEye = [362, 385, 386, 387, 388, 466, 263, 249, 390, 373, 374, 380, 381, 382];

                        [leftEye, rightEye].forEach(eye => {
                            debugCtx.beginPath();
                            eye.forEach((idx, i) => {
                                if (landmarks[idx]) {
                                    const x = landmarks[idx].x * videoWidth;
                                    const y = landmarks[idx].y * videoHeight;
                                    if (i === 0) {
                                        debugCtx.moveTo(x, y);
                                    } else {
                                        debugCtx.lineTo(x, y);
                                    }
                                }
                            });
                            debugCtx.closePath();
                            debugCtx.stroke();
                        });

                        // Draw lips outline
                        const lips = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146];
                        debugCtx.beginPath();
                        lips.forEach((idx, i) => {
                            if (landmarks[idx]) {
                                const x = landmarks[idx].x * videoWidth;
                                const y = landmarks[idx].y * videoHeight;
                                if (i === 0) {
                                    debugCtx.moveTo(x, y);
                                } else {
                                    debugCtx.lineTo(x, y);
                                }
                            }
                        });
                        debugCtx.closePath();
                        debugCtx.stroke();

                        // Draw iris centers as points
                        const irisCenters = [468, 473];
                        irisCenters.forEach(idx => {
                            if (landmarks[idx]) {
                                const x = landmarks[idx].x * videoWidth;
                                const y = landmarks[idx].y * videoHeight;
                                debugCtx.beginPath();
                                debugCtx.arc(x, y, 5 / scale, 0, 2 * Math.PI); // Adjust radius for scaling
                                debugCtx.fill();
                            }
                        });

                        debugCtx.restore();
                    }


                    // Record Paragraph-Level Data (Throttled to 500ms for performance)
                    if (scrollContainerRef.current && (!lastDataPointTimeRef.current || now - lastDataPointTimeRef.current > 500)) {
                        lastDataPointTimeRef.current = now;

                        // Get paragraph index from CALIBRATED gaze coordinates
                        // Ensure coordinates are finite to prevent elementFromPoint crash
                        if (Number.isFinite(calibratedGazeX) && Number.isFinite(calibratedGazeY)) {
                            const paragraphIndex = getContentIndex(calibratedGazeX, calibratedGazeY);

                            // Update paragraph tracking if gaze is on content
                            if (paragraphIndex !== null) {
                                updateCurrentParagraph(paragraphIndex, newMetrics, now);
                            }
                        }
                    }
                }
            }
        }

        requestRef.current = requestAnimationFrame(predictWebcam);
    };

    // Helper to parse content into proper paragraph tags
    const parseContentIntoParagraphs = (rawContent) => {
        // If already HTML, return as-is
        if (rawContent.trim().startsWith('<')) {
            return rawContent;
        }

        // Split by double newlines to get paragraphs
        const paragraphs = rawContent
            .split(/\n\n+/)
            .map(p => p.trim())
            .filter(p => p.length > 0);

        // Return array of paragraph strings
        return paragraphs.map(p => p.replace(/\n/g, ' '));
    };

    // Helper to get paragraph index from gaze position
    const getContentIndex = (x, y) => {
        try {
            if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
            if (!readingContentRef.current) return null;

            const contentElement = readingContentRef.current.getContentRef();
            if (!contentElement) return null;

            const element = document.elementFromPoint(x, y);
            if (!element || !contentElement.contains(element)) return null;

            // Find paragraph element
            const paragraph = element.closest('p, h1, h2, h3, h4, h5, h6, li');
            if (!paragraph) return null;

            // Get all paragraphs
            const allParagraphs = contentElement.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li');
            const paragraphIndex = Array.from(allParagraphs).indexOf(paragraph);

            return paragraphIndex >= 0 ? paragraphIndex : null;
        } catch (error) {
            console.error('Error in getContentIndex:', error);
            return null;
        }
    };

    // Finalize current paragraph summary with weighted metrics
    const finalizeParagraphSummary = () => {
        const current = currentParagraphRef.current;
        if (current.index === null || current.hitCount === 0) return;

        const now = performance.now();
        const acc = current.metricsAccumulator;

        // Calculate weighted averages
        const calculateWeightedAvg = (values) => {
            if (values.length === 0) return 0;
            const sum = values.reduce((a, b) => a + b, 0);
            return sum / values.length;
        };

        // Calculate emotion distribution
        const emotionDistribution = {};
        const totalEmotions = Object.values(acc.emotions).reduce((a, b) => a + b, 0);
        if (totalEmotions > 0) {
            for (const [emotion, count] of Object.entries(acc.emotions)) {
                emotionDistribution[emotion] = parseFloat((count / totalEmotions).toFixed(3));
            }
        }

        // Store the summary
        sessionDataRef.current.paragraphSummaries[current.index] = {
            paragraphIndex: current.index,
            startTime: current.startTime,
            endTime: now,
            totalDuration: now - current.startTime,
            hitCount: current.hitCount,
            metrics: {
                attention: parseFloat(calculateWeightedAvg(acc.attention).toFixed(2)),
                stress: parseFloat(calculateWeightedAvg(acc.stress).toFixed(2)),
                emotionDistribution,
                pupilDilation: {
                    left: parseFloat(calculateWeightedAvg(acc.pupilLeft).toFixed(2)),
                    right: parseFloat(calculateWeightedAvg(acc.pupilRight).toFixed(2))
                },
                blinkRate: parseFloat(calculateWeightedAvg(acc.blinkRate).toFixed(2)),
                heartRate: parseFloat(calculateWeightedAvg(acc.heartRate).toFixed(2))
            }
        };

        // Debug log with detailed summary
        const summary = sessionDataRef.current.paragraphSummaries[current.index];
        console.log(
            `📖 Paragraph ${current.index} finalized at ${new Date(now).toISOString()}\n` +
            `   Duration: ${(summary.totalDuration / 1000).toFixed(2)}s | Hits: ${summary.hitCount}\n` +
            `   Metrics: Attention=${summary.metrics.attention}% | Stress=${summary.metrics.stress}% | ` +
            `HR=${summary.metrics.heartRate}bpm | Blink=${summary.metrics.blinkRate}/min\n` +
            `   Pupils: L=${summary.metrics.pupilDilation.left}mm R=${summary.metrics.pupilDilation.right}mm\n` +
            `   Emotions: ${Object.entries(summary.metrics.emotionDistribution).map(([e, p]) => `${e}=${(p * 100).toFixed(1)}%`).join(', ')}`
        );
    };

    // Update current paragraph tracking with new metrics
    const updateCurrentParagraph = (paragraphIndex, metrics, timestamp) => {
        const current = currentParagraphRef.current;

        // If paragraph changed, finalize the previous one
        if (current.index !== null && current.index !== paragraphIndex) {
            finalizeParagraphSummary();

            console.log(`📍 Entered paragraph ${paragraphIndex}`);

            // Reset for new paragraph
            current.index = paragraphIndex;
            current.startTime = timestamp;
            current.lastUpdateTime = timestamp;
            current.hitCount = 0;
            current.metricsAccumulator = {
                attention: [],
                stress: [],
                emotions: {},
                pupilLeft: [],
                pupilRight: [],
                blinkRate: [],
                heartRate: []
            };

            // Update focused paragraph for highlighting
            if (readingContentRef.current) {
                readingContentRef.current.updateHighlight(paragraphIndex);
            }
        }

        // Initialize if first paragraph ever
        if (current.index === null) {
            current.index = paragraphIndex;
            current.startTime = timestamp;
            current.lastUpdateTime = timestamp;
            console.log(`📍 Entered paragraph ${paragraphIndex}`);

            // Update focused paragraph for highlighting
            if (readingContentRef.current) {
                readingContentRef.current.updateHighlight(paragraphIndex);
            }
        }

        // Accumulate metrics
        current.hitCount++;
        current.lastUpdateTime = timestamp;

        const acc = current.metricsAccumulator;
        acc.attention.push(metrics.attentionScore);
        acc.stress.push(metrics.stressLevel);
        acc.pupilLeft.push(metrics.leftPupilDilation);
        acc.pupilRight.push(metrics.rightPupilDilation);
        acc.blinkRate.push(metrics.blinkRate);
        acc.heartRate.push(metrics.heartRate);

        // Count emotions
        const emotion = metrics.currentEmotion;
        if (emotion) {
            acc.emotions[emotion] = (acc.emotions[emotion] || 0) + 1;
        }
    };

    // Stage 1: Detect basic facial movements
    const detectFacialMovements = (landmarks, videoWidth, videoHeight) => {
        if (!landmarks || landmarks.length === 0) {
            return { movements: {}, features: {} };
        }

        // Key landmark indices
        const leftMouthCorner = landmarks[61];
        const rightMouthCorner = landmarks[291];
        const upperLip = landmarks[13];
        const lowerLip = landmarks[14];
        const leftEyebrowInner = landmarks[70];
        const rightEyebrowInner = landmarks[300];
        const leftEyeUpper = landmarks[159];
        const leftEyeLower = landmarks[145];
        const rightEyeUpper = landmarks[386];
        const rightEyeLower = landmarks[374];
        const noseTip = landmarks[1];

        // Calculate raw facial features
        const mouthCenterY = (leftMouthCorner.y + rightMouthCorner.y) / 2;
        const lipDistance = Math.abs(upperLip.y - lowerLip.y) * videoHeight;
        const mouthCurve = noseTip.y - mouthCenterY;
        const leftEyebrowHeight = leftEyeUpper.y - leftEyebrowInner.y;
        const rightEyebrowHeight = rightEyeUpper.y - rightEyebrowInner.y;
        const avgEyebrowHeight = (leftEyebrowHeight + rightEyebrowHeight) / 2;
        const leftEyeOpen = Math.abs(leftEyeUpper.y - leftEyeLower.y) * videoHeight;
        const rightEyeOpen = Math.abs(rightEyeUpper.y - rightEyeLower.y) * videoHeight;
        const avgEyeOpen = (leftEyeOpen + rightEyeOpen) / 2;
        const mouthWidth = Math.abs(rightMouthCorner.x - leftMouthCorner.x) * videoWidth;

        // Detect facial movements with intensity (0-100)
        const movements = {};

        // Smiling: less negative than neutral (-0.062)
        // User reports smiling at -0.048
        if (mouthCurve > -0.062 && mouthCurve < 0) {
            const smileIntensity = Math.abs(mouthCurve + 0.062); // Distance from neutral -0.062
            if (smileIntensity > 0.01) {
                movements.smiling = Math.min(100, smileIntensity * 5000); // Strong smile (at -0.048 = 0.014 distance)
            } else if (smileIntensity > 0.005) {
                movements.smiling = Math.min(70, smileIntensity * 4000); // Moderate smile
            } else {
                movements.smiling = Math.min(50, smileIntensity * 3000); // Gentle smile
            }
        } else {
            movements.smiling = 0;
        }

        // Frowning: more negative than neutral (-0.062)
        // User reports frowning at -0.07
        if (mouthCurve < -0.065) {
            const frownIntensity = Math.abs(mouthCurve + 0.062); // Distance from neutral -0.062
            if (frownIntensity > 0.006) {
                movements.frowning = Math.min(100, frownIntensity * 6000); // Strong frown (at -0.07 = 0.008 distance)
            } else if (frownIntensity > 0.003) {
                movements.frowning = Math.min(70, frownIntensity * 5000); // Moderate frown
            } else {
                movements.frowning = Math.min(50, frownIntensity * 4000); // Gentle frown
            }
        } else {
            movements.frowning = 0;
        }

        // Mouth opening
        if (lipDistance > 8) {
            movements.mouthOpen = Math.min(100, (lipDistance - 8) * 8);
        } else {
            movements.mouthOpen = 0;
        }

        // Eyebrows raised (significantly above baseline, > 0.023)
        if (avgEyebrowHeight > 0.023) {
            const raiseIntensity = avgEyebrowHeight - 0.023;
            movements.eyebrowsRaised = Math.min(100, raiseIntensity * 5000);
        } else {
            movements.eyebrowsRaised = 0;
        }

        // Eyebrows furrowed (slightly above baseline 0.016, between 0.018 and 0.023)
        if (avgEyebrowHeight > 0.018 && avgEyebrowHeight <= 0.023) {
            const furrowIntensity = avgEyebrowHeight - 0.018;
            movements.eyebrowsFurrowed = Math.min(100, furrowIntensity * 10000);
        } else {
            movements.eyebrowsFurrowed = 0;
        }

        // Eyes wide open
        // More sensitive detection
        if (avgEyeOpen > 10) {
            movements.eyesWide = Math.min(100, (avgEyeOpen - 10) * 12);
        } else {
            movements.eyesWide = 0;
        }

        // Store raw features for debugging
        const features = {
            mouthCurve: mouthCurve.toFixed(4),
            lipDistance: lipDistance.toFixed(2),
            avgEyebrowHeight: avgEyebrowHeight.toFixed(4),
            avgEyeOpen: avgEyeOpen.toFixed(2),
            mouthWidth: mouthWidth.toFixed(2)
        };

        return { movements, features };
    };

    // Stage 2: Classify emotion based on detected movements
    const classifyEmotion = (movements) => {
        const scores = {};

        // Happy: smiling + optional mouth open
        scores.Happy = movements.smiling || 0;
        if (movements.mouthOpen > 0) {
            scores.Happy += movements.mouthOpen * 0.3;
        }

        // Surprised: eyebrows raised + eyes wide + mouth open
        scores.Surprised = 0;
        if (movements.eyebrowsRaised > 30) scores.Surprised += movements.eyebrowsRaised * 0.5;
        if (movements.eyesWide > 30) scores.Surprised += movements.eyesWide * 0.4;
        if (movements.mouthOpen > 40) scores.Surprised += movements.mouthOpen * 0.3;

        // Sad: frowning + optional eyebrows furrowed
        scores.Sad = movements.frowning || 0;
        if (movements.eyebrowsFurrowed > 0) {
            scores.Sad += movements.eyebrowsFurrowed * 0.3;
        }

        // Angry: eyebrows furrowed + optional frowning
        scores.Angry = movements.eyebrowsFurrowed || 0;
        if (movements.frowning > 0) {
            scores.Angry += movements.frowning * 0.4;
        }

        // Neutral: high when no strong movements
        scores.Neutral = 50;
        const totalMovement = Object.values(movements).reduce((a, b) => a + b, 0);
        if (totalMovement < 50) {
            scores.Neutral += (50 - totalMovement);
        } else {
            scores.Neutral = Math.max(0, 50 - (totalMovement - 50) * 0.5);
        }

        // Find emotion with highest score
        let maxEmotion = 'Neutral';
        let maxScore = 0;
        Object.entries(scores).forEach(([emotion, score]) => {
            if (score > maxScore) {
                maxScore = score;
                maxEmotion = emotion;
            }
        });

        // Calculate confidence
        const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
        const confidence = totalScore > 0 ? Math.round((maxScore / totalScore) * 100) : 0;

        return {
            emotion: maxEmotion,
            confidence,
            scores: Object.fromEntries(
                Object.entries(scores).map(([k, v]) => [k, Math.round(v)])
            ),
            movements: Object.fromEntries(
                Object.entries(movements).map(([k, v]) => [k, Math.round(v)])
            )
        };
    };

    // Combined detection function
    const detectEmotion = (landmarks, videoWidth, videoHeight) => {
        const { movements, features } = detectFacialMovements(landmarks, videoWidth, videoHeight);
        const result = classifyEmotion(movements);
        return {
            ...result,
            features
        };
    };

    // Get emoji for current emotion
    const getEmotionEmoji = (emotion) => {
        const emojiMap = {
            'Happy': '😊',
            'Surprised': '😮',
            'Sad': '😔',
            'Angry': '😠',
            'Neutral': '😐'
        };
        return emojiMap[emotion] || '😐';
    };

    // Handle Calibration Click
    const handleCalibrationClick = (targetX, targetY) => {
        // Record current raw gaze
        const rawX = metrics.rawGazeX;
        const rawY = metrics.rawGazeY;

        // Store point
        const newPoints = [...calibrationPoints, { targetX, targetY, rawX, rawY }];
        setCalibrationPoints(newPoints);

        // Advance step
        if (calibrationStep < 8) {
            setCalibrationStep(prev => prev + 1);
        } else {
            // Finished
            finishCalibration(newPoints);
        }
    };

    const finishCalibration = (points) => {
        // Calculate min/max raw gaze values observed during calibration
        // We assume the user looked at the edges of the screen (10% and 90%)
        // We extrapolate to 0% and 100%

        // Simple approach: Find min/max raw X and Y
        // This maps the "looked at" range to the "screen" range

        let minRawX = Infinity, maxRawX = -Infinity;
        let minRawY = Infinity, maxRawY = -Infinity;

        points.forEach(p => {
            if (p.rawX < minRawX) minRawX = p.rawX;
            if (p.rawX > maxRawX) maxRawX = p.rawX;
            if (p.rawY < minRawY) minRawY = p.rawY;
            if (p.rawY > maxRawY) maxRawY = p.rawY;
        });

        // Add some padding/extrapolation since we only calibrated at 10% and 90%
        // Range = 80% of screen.
        // Full range should be roughly (max - min) / 0.8
        const rangeX = maxRawX - minRawX;
        const rangeY = maxRawY - minRawY;

        const extrapolatedMinX = minRawX - (rangeX * 0.125); // 10% / 80% = 0.125
        const extrapolatedMaxX = maxRawX + (rangeX * 0.125);
        const extrapolatedMinY = minRawY - (rangeY * 0.125);
        const extrapolatedMaxY = maxRawY + (rangeY * 0.125);

        const mapping = {
            minX: extrapolatedMinX,
            maxX: extrapolatedMaxX,
            minY: extrapolatedMinY,
            maxY: extrapolatedMaxY
        };

        setCalibrationMapping(mapping);
        setCalibrationWindowSize({ width: window.innerWidth, height: window.innerHeight });
        setIsCalibrating(false);
        setCalibrationStep(0);
        setCalibrationPoints([]);

        // Save to localStorage with window size
        localStorage.setItem('gaze_calibration', JSON.stringify({
            mapping,
            windowSize: { width: window.innerWidth, height: window.innerHeight }
        }));

        alert('Calibration Complete!');
    };

    // Track window resize and adjust calibration
    useEffect(() => {
        const handleResize = () => {
            const newWidth = window.innerWidth;
            const newHeight = window.innerHeight;

            // If we have calibration and window size changed, update the reference
            if (calibrationMapping) {
                setCalibrationWindowSize({ width: newWidth, height: newHeight });
                console.log('📐 Window resized - calibration will be adjusted');
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [calibrationMapping]);

    // Load calibration on mount
    useEffect(() => {
        const saved = localStorage.getItem('gaze_calibration');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                // Handle both old format (just mapping) and new format (with windowSize)
                if (data.mapping) {
                    setCalibrationMapping(data.mapping);
                    if (data.windowSize) {
                        setCalibrationWindowSize(data.windowSize);
                    }
                } else {
                    // Old format - just the mapping
                    setCalibrationMapping(data);
                }
            } catch (e) {
                console.error('Failed to load calibration', e);
            }
        }
    }, []);

    // Inject CSS for gaze-based paragraph highlighting
    useEffect(() => {
        const styleId = 'gaze-highlight-style';
        let styleEl = document.getElementById(styleId);

        if (!styleEl) {
            styleEl = document.createElement('style');
            styleEl.id = styleId;
            document.head.appendChild(styleEl);
        }

        const highlightColor = theme === 'dark'
            ? 'rgba(168, 85, 247, 0.8)'
            : theme === 'sepia'
                ? 'rgba(139, 69, 19, 0.8)'
                : 'rgba(168, 85, 247, 0.7)';

        const subtleBorderColor = theme === 'dark'
            ? 'rgba(168, 85, 247, 0.2)'
            : theme === 'sepia'
                ? 'rgba(139, 69, 19, 0.2)'
                : 'rgba(168, 85, 247, 0.15)';

        styleEl.textContent = `
            /* Counter for paragraph indices (start at 0 to match array) */
            .prose {
                counter-reset: paragraph-counter -1;
            }
            
            /* All paragraphs have border with index number */
            .prose p,
            .prose h1,
            .prose h2,
            .prose h3,
            .prose h4,
            .prose h5,
            .prose h6,
            .prose li {
                counter-increment: paragraph-counter;
                border-left: 4px solid ${subtleBorderColor} !important;
                padding-left: 12px !important;
                transition: border-left-color 0.3s ease !important;
                position: relative !important;
            }
            
            /* Paragraph index number - vertically centered */
            .prose p::before,
            .prose h1::before,
            .prose h2::before,
            .prose h3::before,
            .prose h4::before,
            .prose h5::before,
            .prose h6::before,
            .prose li::before {
                content: counter(paragraph-counter);
                position: absolute;
                left: -28px;
                top: 50%;
                transform: translateY(-50%);
                font-size: 10px;
                color: ${subtleBorderColor};
                font-family: 'SF Mono', 'Monaco', 'Consolas', monospace;
                opacity: 0.6;
                width: 22px;
                text-align: right;
                line-height: 1;
            }
            
            /* Focused paragraph - highlighted border */
            p[data-gaze-focused="true"],
            h1[data-gaze-focused="true"],
            h2[data-gaze-focused="true"],
            h3[data-gaze-focused="true"],
            h4[data-gaze-focused="true"],
            h5[data-gaze-focused="true"],
            h6[data-gaze-focused="true"],
            li[data-gaze-focused="true"] {
                border-left-color: ${highlightColor} !important;
            }
            
            /* Focused paragraph index - brighter */
            p[data-gaze-focused="true"]::before,
            h1[data-gaze-focused="true"]::before,
            h2[data-gaze-focused="true"]::before,
            h3[data-gaze-focused="true"]::before,
            h4[data-gaze-focused="true"]::before,
            h5[data-gaze-focused="true"]::before,
            h6[data-gaze-focused="true"]::before,
            li[data-gaze-focused="true"]::before {
                color: ${highlightColor};
                opacity: 1;
                font-weight: 600;
            }
        `;

        // console.log('✅ CSS injected for theme:', theme); // Cleaned
    }, [theme]);

    // Persist theme to localStorage
    useEffect(() => {
        localStorage.setItem('reader_theme', theme);
    }, [theme]);

    // Persist fontSize to localStorage
    useEffect(() => {
        localStorage.setItem('reader_fontSize', fontSize.toString());
    }, [fontSize]);

    // Persist readingWidth to localStorage
    useEffect(() => {
        localStorage.setItem('reader_readingWidth', readingWidth.toString());
    }, [readingWidth]);

    const handleFinishReading = async () => {
        try {
            // Finalize the current paragraph before saving
            finalizeParagraphSummary();

            await saveSession(sessionDataRef.current);
            navigate('/replay');
        } catch (err) {
            console.error('Failed to save session:', err);
            alert('Failed to save session');
        }
    };

    // Theme Styles
    const getThemeStyles = () => {
        switch (theme) {
            case 'sepia': return { bg: '#f4ecd8', text: '#5b4636' };
            case 'dark': return { bg: '#1e293b', text: '#cbd5e1' };
            default: return { bg: '#ffffff', text: '#334155' };
        }
    };
    const themeStyle = getThemeStyles();

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-64px)] bg-[var(--bg-primary)]">
                <Loader2 className="w-12 h-12 animate-spin text-[var(--accent)] mb-4" />
                <p className="text-[var(--text-secondary)]">Opening book...</p>
            </div>
        );
    }

    if (error) {
        const isCopyrightError = error.includes('copyrighted') || error.includes('restricted') || error.includes('unavailable');
        const isFormatError = error.includes('No suitable text format');

        return (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-64px)] text-[var(--danger)] bg-[var(--bg-primary)] p-6 text-center">
                <AlertCircle className="w-16 h-16 mb-6 opacity-80" />
                <h2 className="text-2xl font-bold mb-2">
                    {isCopyrightError || isFormatError ? 'Book Not Available' : 'Unable to load book'}
                </h2>
                <p className="text-lg opacity-80 max-w-md mb-8">
                    {isCopyrightError
                        ? "This book is under copyright protection and cannot be read for free. Please try searching for public domain classics like 'Dracula' or 'Pride and Prejudice'."
                        : isFormatError
                            ? "We couldn't find a digital text version of this book. It might be a physical-only record or not yet digitized."
                            : error
                    }
                </p>
                <button
                    onClick={() => navigate('/')}
                    className="px-6 py-3 bg-[var(--bg-secondary)] rounded-xl hover:bg-[var(--border)] transition-all text-[var(--text-primary)] font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                    Return to Library
                </button>
            </div>
        );
    }



    return (
        <div className="flex h-screen overflow-hidden bg-[var(--bg-primary)]">
            {/* Main Reading Area - Tablet Portrait Width */}
            <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                onFocus={() => setIsPageFocused(true)}
                onBlur={() => setIsPageFocused(false)}
                className="flex-1 overflow-y-auto scroll-smooth transition-colors duration-300 relative"
                style={{ backgroundColor: themeStyle.bg, color: themeStyle.text }}
                tabIndex={0}
            >
                {/* Dynamic Reading Width */}
                <div className="mx-auto px-6 py-12 min-h-full relative transition-all duration-300" style={{ maxWidth: `${readingWidth}ch` }}>
                    {/* Book Title */}
                    <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center font-serif leading-tight">
                        {book.title}
                    </h1>
                    <p className="text-center opacity-70 mb-6 font-sans uppercase tracking-widest text-xs">
                        {book.authors.map(a => a.name).join(', ')}
                    </p>


                    {/* Reading Content */}
                    <ReadingContent
                        ref={readingContentRef}
                        content={content}
                        fontSize={fontSize}
                        readingWidth={readingWidth}
                        theme={theme}
                        themeStyle={themeStyle}
                    />

                    {/* Gaze Pointer - Shows where user is looking */}
                    {isPageFocused && metrics.gazeX > 0 && metrics.gazeY > 0 && (
                        <div
                            className="fixed pointer-events-none z-50 transition-all duration-100"
                            style={{
                                left: `${metrics.gazeX}px`,
                                top: `${metrics.gazeY}px`,
                                transform: 'translate(-50%, -50%)'
                            }}
                        >
                            {/* Inner dot */}
                            <div
                                className="w-6 h-6 rounded-full"
                                style={{
                                    backgroundColor: '#ff0000',
                                    opacity: 0.9,
                                    boxShadow: '0 0 10px rgba(255, 0, 0, 0.8), 0 0 20px rgba(255, 0, 0, 0.4)'
                                }}
                            ></div>
                            {/* Outer ring */}
                            <div
                                className="absolute inset-0 w-10 h-10 -m-2 rounded-full border-3 animate-pulse"
                                style={{
                                    borderColor: '#ff0000',
                                    borderWidth: '3px',
                                    borderStyle: 'solid',
                                    opacity: 0.6
                                }}
                            ></div>
                        </div>
                    )}
                </div>
            </div>

            {/* Fixed Right Sidebar - Compact Layout */}
            {/* Fixed Right Sidebar - Compact Layout */}
            <aside
                className="bg-[var(--bg-secondary)] border-l border-[var(--border)] flex flex-col overflow-y-auto elevation-2"
                style={{ width: '384px', minWidth: '384px', maxWidth: '384px' }}
            >
                <div className="p-5 flex flex-col h-full space-y-4">
                    {/* Header */}
                    <div className="pb-4 border-b border-[var(--border)]">
                        <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className={`${isPageFocused ? 'animate-ping' : ''} absolute inline-flex h-full w-full rounded-full bg-${isPageFocused ? 'red' : 'gray'}-400 opacity-75`}></span>
                                <span className={`relative inline-flex rounded-full h-2.5 w-2.5 bg-${isPageFocused ? 'red' : 'gray'}-500`}></span>
                            </span>
                            <div>
                                <div>{isPageFocused ? 'Live Tracking' : 'Paused'}</div>
                                <div className="text-[10px] text-[var(--text-secondary)] font-normal mt-0.5">
                                    Face: 15fps • Paragraph: 2Hz • Metrics: 1Hz
                                </div>
                            </div>
                        </h2>
                    </div>

                    {/* Camera Feed & Face Mesh - Side by Side */}
                    <div className="space-y-2">
                        <div className="text-xs font-medium text-[var(--text-secondary)]">Video & Mesh</div>
                        <div className="grid grid-cols-2 gap-3">
                            {/* Camera Feed */}
                            <div className="bg-black rounded-lg overflow-hidden relative aspect-square border border-[var(--border)]">
                                <video
                                    ref={videoRef}
                                    id="webcam"
                                    className="w-full h-full object-cover -scale-x-100"
                                    style={{ zIndex: 1, ...zoomStyle }}
                                    autoPlay
                                    playsInline
                                    muted
                                ></video>
                                {!isCameraOn && (
                                    <div className="absolute inset-0 flex items-center justify-center text-[var(--text-secondary)] text-xs bg-black">
                                        Camera Off
                                    </div>
                                )}
                                <div className="absolute bottom-1 left-0 right-0 text-center">
                                    <span className="text-xs bg-black/50 text-white px-2 py-0.5 rounded">Camera</span>
                                </div>
                            </div>
                            {/* Face Mesh */}
                            <div className="bg-black rounded-lg overflow-hidden relative aspect-square border border-[var(--border)]">
                                <canvas ref={debugMeshCanvasRef} className="w-full h-full" />
                                <div className="absolute bottom-1 left-0 right-0 text-center">
                                    <span className="text-xs bg-black/50 text-white px-2 py-0.5 rounded">Mesh</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Eye Visualization - Real-time Pupil Detection */}
                    <div className="space-y-2">
                        <div className="text-xs font-medium text-[var(--text-secondary)]">Pupil Tracking</div>
                        <div className="grid grid-cols-2 gap-3">
                            {/* Right Eye Canvas (appears on left in mirrored view) */}
                            <div className="bg-black rounded-lg overflow-hidden relative aspect-square border border-[var(--border)]">
                                <canvas ref={rightEyeCanvasRef} className="w-full h-full" />
                                <div className="absolute bottom-1 left-0 right-0 text-center">
                                    <span className="text-xs bg-black/50 text-white px-2 py-0.5 rounded">R: {Math.round(metrics.rightPupilDilation)}%</span>
                                </div>
                            </div>
                            {/* Left Eye Canvas (appears on right in mirrored view) */}
                            <div className="bg-black rounded-lg overflow-hidden relative aspect-square border border-[var(--border)]">
                                <canvas ref={leftEyeCanvasRef} className="w-full h-full" />
                                <div className="absolute bottom-1 left-0 right-0 text-center">
                                    <span className="text-xs bg-black/50 text-white px-2 py-0.5 rounded">L: {Math.round(metrics.leftPupilDilation)}%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Facial Movements Display */}
                    <div className="space-y-2">
                        <div className="text-xs font-medium text-[var(--text-secondary)]">Facial Movements</div>
                        <div className="bg-[var(--bg-tertiary)] p-3 rounded-lg border border-[var(--border)] h-[56px] flex items-center">
                            {Object.entries(emotionDebug.movements || {}).filter(([_, value]) => value > 5).length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {Object.entries(emotionDebug.movements || {})
                                        .filter(([_, value]) => value > 5)
                                        .map(([movement, intensity]) => (
                                            <div
                                                key={movement}
                                                className="px-2 py-1 rounded-md text-xs font-medium"
                                                style={{
                                                    backgroundColor: `rgba(168, 85, 247, ${0.1 + (intensity / 100) * 0.2})`,
                                                    border: '1px solid rgba(168, 85, 247, 0.3)',
                                                    color: 'var(--text-primary)'
                                                }}
                                            >
                                                {movement}
                                            </div>
                                        ))
                                    }
                                </div>
                            ) : (
                                <div className="w-full text-center text-xs text-[var(--text-secondary)]">
                                    No movements detected
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Compact Metrics Grid - 2x3 */}
                    <div className="space-y-2">
                        <div className="text-xs font-medium text-[var(--text-secondary)]">Biometric Metrics</div>
                        <div className="grid grid-cols-2 gap-2">
                            <CompactMetricCard
                                label="Emotion"
                                value={metrics.currentEmotion}
                                unit=""
                                color="#FFB84D"
                                icon={getEmotionEmoji(metrics.currentEmotion)}
                            />
                            <CompactMetricCard
                                label="Engagement"
                                value={Math.round(metrics.attentionScore)}
                                unit="%"
                                color="var(--success)"
                                icon="👁️"
                            />
                            <CompactMetricCard
                                label="Tiredness"
                                value={Math.round(metrics.tirednessScore)}
                                unit="%"
                                color="var(--warning)"
                                icon="😴"
                            />
                            <CompactMetricCard
                                label="Stress"
                                value={Math.round(metrics.stressLevel)}
                                unit="%"
                                color="#FF6B6B"
                                icon="😰"
                            />
                            <CompactMetricCard
                                label="SpO2"
                                value={Math.round(metrics.oxygenation)}
                                unit="%"
                                color="#4CC9F0"
                                icon="🩸"
                            />
                            <CompactMetricCard
                                label="Heart Rate"
                                value={metrics.heartRate || '--'}
                                unit="BPM"
                                color="#FF6B9D"
                                icon="💗"
                            />
                            <CompactMetricCard
                                label="Pupil Avg"
                                value={Math.round(metrics.avgPupilDilation)}
                                unit="%"
                                color="#9D6BFF"
                                icon="⚫"
                            />
                        </div>
                    </div>

                    {/* Emotion Details Panel */}
                    <div className="space-y-2">
                        <div
                            className="text-xs font-medium text-[var(--text-secondary)] flex items-center justify-between cursor-pointer hover:text-[var(--text-primary)] transition-colors"
                            onClick={() => setEmotionDetailsExpanded(!emotionDetailsExpanded)}
                        >
                            <span>Emotion Details</span>
                            <span className="text-lg" style={{ transform: emotionDetailsExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>▼</span>
                        </div>
                        {emotionDetailsExpanded && (
                            <div className="bg-[var(--bg-tertiary)] p-3 rounded-lg border border-[var(--border)] space-y-2">
                                {/* Confidence */}
                                <div className="text-xs">
                                    <span className="text-[var(--text-secondary)]">Confidence: </span>
                                    <span className="font-mono font-bold text-[var(--accent)]">{metrics.emotionConfidence}%</span>
                                </div>

                                {/* Emotion Scores */}
                                <div className="space-y-1">
                                    <div className="text-xs font-medium text-[var(--text-secondary)]">Scores:</div>
                                    {Object.entries(emotionDebug.scores).map(([emotion, score]) => (
                                        <div key={emotion} className="flex items-center justify-between text-xs">
                                            <span className="text-[var(--text-secondary)]">{emotion}:</span>
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 h-1.5 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-[var(--accent)]"
                                                        style={{ width: `${score}%` }}
                                                    ></div>
                                                </div>
                                                <span className="font-mono w-8 text-right">{score}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Facial Movements */}
                                <div className="space-y-1 pt-2 border-t border-[var(--border)]">
                                    <div className="text-xs font-medium text-[var(--text-secondary)]">Movements:</div>
                                    {Object.entries(emotionDebug.movements || {}).map(([movement, intensity]) => (
                                        <div key={movement} className="flex items-center justify-between text-xs">
                                            <span className="text-[var(--text-secondary)]">{movement}:</span>
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 h-1.5 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-purple-500"
                                                        style={{ width: `${intensity}%` }}
                                                    ></div>
                                                </div>
                                                <span className="font-mono w-8 text-right">{intensity}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Feature Values */}
                                <div className="space-y-1 pt-2 border-t border-[var(--border)]">
                                    <div className="text-xs font-medium text-[var(--text-secondary)]">Features:</div>
                                    {Object.entries(emotionDebug.features).map(([feature, value]) => (
                                        <div key={feature} className="flex justify-between text-xs">
                                            <span className="text-[var(--text-secondary)]">{feature}:</span>
                                            <span className="font-mono">{value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Heartrate & Blink Graphs */}
                    <div className="space-y-2">
                        <div
                            className="text-xs font-medium text-[var(--text-secondary)] flex items-center justify-between cursor-pointer hover:text-[var(--text-primary)] transition-colors"
                            onClick={() => setGraphsExpanded(!graphsExpanded)}
                        >
                            <span>Heartrate & Blink</span>
                            <span className="text-lg" style={{ transform: graphsExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>▼</span>
                        </div>
                        {graphsExpanded && (
                            <div className="space-y-3">
                                {/* Heart Rate Graph */}
                                <div className="bg-[var(--bg-tertiary)] p-3 rounded-lg border border-[var(--border)]">
                                    <LineGraph
                                        data={heartRateHistory}
                                        label="Heart Rate"
                                        color="#FF6B9D"
                                        unit=" BPM"
                                        height={50}
                                    />
                                </div>

                                {/* Blink Rate Graph */}
                                <div className="bg-[var(--bg-tertiary)] p-3 rounded-lg border border-[var(--border)]">
                                    <LineGraph
                                        data={blinkRateHistory}
                                        label="Blink Rate"
                                        color="var(--accent)"
                                        unit="/min"
                                        height={50}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Focus State Indicator */}
                    <div className="mt-auto pt-4 border-t border-[var(--border)]">
                        <div className="flex items-center justify-between text-xs">
                            <span className="text-[var(--text-secondary)]">Status:</span>
                            <span className="font-medium" style={{ color: isPageFocused ? 'var(--success)' : 'var(--text-secondary)' }}>
                                {isPageFocused ? metrics.focusState : 'Not Focused'}
                            </span>
                        </div>
                    </div>
                    {/* Footer */}
                    <div className="mt-6 pt-6 border-t border-[var(--border)] text-center">
                        <p className="text-xs text-[var(--text-secondary)] opacity-50">
                            Session ID: {sessionDataRef.current.startTime}
                        </p>
                    </div>
                </div>
            </aside>
            {/* Calibration Overlay */}
            {/* Calibration Overlay - Material Design Style */}
            {isCalibrating && createPortal(
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        backgroundColor: 'rgba(0,0,0,0.95)',
                        zIndex: 9999,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'flex-start',
                        paddingTop: '4rem',
                        cursor: 'crosshair',
                    }}
                >
                    {/* Message Box near top */}
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 rounded-2xl shadow-2xl text-center max-w-md mb-8" style={{ marginTop: '15vh' }}>
                        <h2 className="text-2xl font-bold text-white mb-2">Calibration</h2>
                        <p className="text-white/80 text-sm">Step {calibrationStep + 1} of 9</p>
                        <p className="text-white/70 text-sm mt-2">Focus on the dot and click it</p>
                    </div>

                    {/* Cancel Button below message */}
                    <button
                        className="mt-4 px-6 py-2 text-white/70 hover:text-white font-medium tracking-wide uppercase text-sm transition-colors hover:bg-white/5 rounded-full"
                        onClick={() => {
                            setIsCalibrating(false);
                            setCalibrationStep(0);
                            setCalibrationPoints([]);
                        }}
                    >
                        Cancel
                    </button>

                    {/* Calibration Dot with extra vertical spacing */}
                    <div className="flex items-center justify-center mb-24">
                        {CALIBRATION_DOTS[calibrationStep] && (
                            <div
                                className="absolute transition-all duration-500 ease-out"
                                style={{
                                    left: `${CALIBRATION_DOTS[calibrationStep].x}%`,
                                    top: `${CALIBRATION_DOTS[calibrationStep].y}%`,
                                    transform: 'translate(-50%, -50%)',
                                }}
                            >
                                <div
                                    className="relative group cursor-pointer"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleCalibrationClick(CALIBRATION_DOTS[calibrationStep].x, CALIBRATION_DOTS[calibrationStep].y);
                                    }}
                                >
                                    {/* Ripple effect */}
                                    <div className="absolute inset-0 bg-[var(--accent)] rounded-full animate-ping opacity-20"></div>
                                    {/* Core dot */}
                                    <div className="relative w-12 h-12 bg-[var(--accent)] rounded-full shadow-[0_0_20px_rgba(168,85,247,0.5)] border-4 border-white flex items-center justify-center transform transition-transform group-hover:scale-110 active:scale-95">
                                        <div className="w-2 h-2 bg-white rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>


                </div>,
                document.body
            )}
        </div >
    );
};

const MetricCard = ({ label, value, color, status }) => (
    <div className="bg-[var(--bg-tertiary)] p-5 rounded-2xl border border-[var(--border)] shadow-sm transition-all hover:shadow-md">
        <div className="flex justify-between items-center mb-3">
            <div className="text-sm font-medium text-[var(--text-primary)]">{label}</div>
            <div className="text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border)]">{status}</div>
        </div>
        <div className="h-2.5 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
            <div
                className="h-full transition-all duration-500 ease-out rounded-full"
                style={{ width: `${value}%`, backgroundColor: color }}
            ></div>
        </div>
    </div>
);

export default Reader;
