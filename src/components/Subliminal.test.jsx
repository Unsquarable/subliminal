import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Subliminal from './Subliminal';

// Mock dependencies
vi.mock('../services/vision/faceLandmarker', () => ({
    createFaceLandmarker: vi.fn().mockResolvedValue({}),
    detectFace: vi.fn().mockReturnValue({ faceLandmarks: [] })
}));

vi.mock('../services/metrics/engine', () => ({
    metricsEngine: {
        process: vi.fn().mockReturnValue({}),
        state: {},
        on: vi.fn().mockReturnValue(() => { }),
        reset: vi.fn()
    }
}));

// Mock DynamicEyeLogo to avoid canvas issues in jsdom
vi.mock('./DynamicEyeLogo', () => ({
    DynamicEyeLogo: () => <div data-testid="dynamic-eye-logo">Eye Logo</div>
}));

describe('Subliminal Component', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        // Mock getUserMedia
        Object.defineProperty(global.navigator, 'mediaDevices', {
            value: {
                getUserMedia: vi.fn().mockResolvedValue({
                    getTracks: () => [{ stop: vi.fn() }]
                })
            },
            writable: true
        });
    });

    it('should render correctly', () => {
        render(<Subliminal />);
        expect(screen.getByTestId('dynamic-eye-logo')).toBeInTheDocument();
    });

    it('should handle camera toggle prop', () => {
        const onCameraToggle = vi.fn();
        render(<Subliminal isCameraOn={true} onCameraToggle={onCameraToggle} />);

        const toggleButton = screen.getByTitle('Turn Camera Off');
        fireEvent.click(toggleButton);

        expect(onCameraToggle).toHaveBeenCalled();
    });

    it('should show calibration overlay when clicked', () => {
        render(<Subliminal isCameraOn={true} />);

        const calibrateButton = screen.getByTitle('Calibrate Gaze');
        fireEvent.click(calibrateButton);

        expect(screen.getByText(/Look at the Red Dot/i)).toBeInTheDocument();
    });
});
