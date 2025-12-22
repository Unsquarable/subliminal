import { useState, useCallback } from 'react';

// 9-point calibration grid
const CALIBRATION_DOTS = [
    { x: 10, y: 10 }, { x: 50, y: 10 }, { x: 90, y: 10 },
    { x: 10, y: 50 }, { x: 50, y: 50 }, { x: 90, y: 50 },
    { x: 10, y: 90 }, { x: 50, y: 90 }, { x: 90, y: 90 }
];

/**
 * Manages 9-point gaze calibration.
 * 
 * @param {Object} options
 * @param {Function} options.getGazeAnalyzer - Function to get gaze analyzer instance
 * @param {Function} options.getRawGaze - Function to get current raw gaze position
 * @returns {Object}
 */
export const useCalibration = ({ getGazeAnalyzer, getRawGaze } = {}) => {
    const [isCalibrating, setIsCalibrating] = useState(false);
    const [calibrationStep, setCalibrationStep] = useState(0);
    const [calibrationPoints, setCalibrationPoints] = useState([]);
    const [showGazePointer, setShowGazePointer] = useState(false);

    const handleCalibrationClick = useCallback((targetX, targetY) => {
        const rawGaze = getRawGaze?.() || { x: 0.5, y: 0.5 };
        const newPoints = [...calibrationPoints, {
            targetX,
            targetY,
            rawX: rawGaze.x,
            rawY: rawGaze.y
        }];
        setCalibrationPoints(newPoints);

        if (calibrationStep < 8) {
            setCalibrationStep(prev => prev + 1);
        } else {
            // Finish calibration
            finishCalibration(newPoints);
        }
    }, [calibrationPoints, calibrationStep, getRawGaze]);

    const finishCalibration = useCallback((points) => {
        let minRawX = Infinity, maxRawX = -Infinity;
        let minRawY = Infinity, maxRawY = -Infinity;

        points.forEach(p => {
            if (p.rawX < minRawX) minRawX = p.rawX;
            if (p.rawX > maxRawX) maxRawX = p.rawX;
            if (p.rawY < minRawY) minRawY = p.rawY;
            if (p.rawY > maxRawY) maxRawY = p.rawY;
        });

        const rangeX = maxRawX - minRawX;
        const rangeY = maxRawY - minRawY;

        const mapping = {
            minX: minRawX - (rangeX * 0.125),
            maxX: maxRawX + (rangeX * 0.125),
            minY: minRawY - (rangeY * 0.125),
            maxY: maxRawY + (rangeY * 0.125)
        };

        // Apply to gaze analyzer
        const gazeAnalyzer = getGazeAnalyzer?.();
        gazeAnalyzer?.setCalibrationMapping?.(mapping);

        // Persist
        localStorage.setItem('gaze_calibration', JSON.stringify({
            mapping,
            windowSize: { width: window.innerWidth, height: window.innerHeight }
        }));

        // Reset state
        setIsCalibrating(false);
        setCalibrationStep(0);
        setCalibrationPoints([]);
    }, [getGazeAnalyzer]);

    const resetCalibration = useCallback(() => {
        localStorage.removeItem('gaze_calibration');
        const gazeAnalyzer = getGazeAnalyzer?.();
        gazeAnalyzer?.clearCalibration?.();
    }, [getGazeAnalyzer]);

    return {
        isCalibrating,
        setIsCalibrating,
        calibrationStep,
        calibrationPoints,
        handleCalibrationClick,
        resetCalibration,
        showGazePointer,
        setShowGazePointer,
        CALIBRATION_DOTS
    };
};

