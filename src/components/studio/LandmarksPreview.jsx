import React, { useRef, useEffect } from 'react';

export function LandmarksPreview({ session, videoRef, width = 240, height = 240 }) {
    const canvasRef = useRef(null);
    const animRef = useRef(null);

    useEffect(() => {
        if (!session?.frames || !canvasRef.current) return;
        const ctx = canvasRef.current.getContext('2d');
        const frames = session.frames;

        const draw = () => {
            if (!videoRef.current) {
                animRef.current = requestAnimationFrame(draw);
                return;
            }
            const tMs = videoRef.current.currentTime * 1000;
            
            let closest = frames[0];
            let minDist = Infinity;
            
            // Linear scan to find the closest feature frame to the video's current time
            for (let i = 0; i < frames.length; i++) {
                const dist = Math.abs(frames[i].t - tMs);
                if (dist < minDist) {
                    minDist = dist;
                    closest = frames[i];
                } else if (dist > minDist) {
                    break;
                }
            }

            ctx.clearRect(0, 0, width, height);
            
            // Only draw if we found a frame and it's somewhat close in time
            if (minDist < 500 && closest?.landmarks) { 
                const lms = closest.landmarks;
                const numPoints = lms.length / 3;

                // Auto-scale the face bounding box to fit the canvas neatly
                let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
                for (let i = 0; i < numPoints; i++) {
                    const x = lms[i * 3];
                    const y = lms[i * 3 + 1];
                    if (x < minX) minX = x;
                    if (x > maxX) maxX = x;
                    if (y < minY) minY = y;
                    if (y > maxY) maxY = y;
                }

                const faceW = maxX - minX || 0.1;
                const faceH = maxY - minY || 0.1;
                const scale = Math.min((width * 0.8) / faceW, (height * 0.8) / faceH);
                
                const cx = width / 2;
                const cy = height / 2;
                const faceCx = (minX + maxX) / 2;
                const faceCy = (minY + maxY) / 2;

                // Draw pose telemetry and ML View label
                ctx.fillStyle = '#666';
                ctx.font = '11px monospace';
                ctx.fillText('ML View (Normalized)', 10, 20);
                const [p, y, r] = closest.pose || [0,0,0];
                ctx.fillText(`P:${Math.round(p)}° Y:${Math.round(y)}° R:${Math.round(r)}°`, 10, 36);
                
                // Show actual offset from video time
                ctx.fillStyle = minDist > 100 ? '#f87171' : '#4ade80';
                ctx.fillText(`Δ: ${Math.round(minDist)}ms`, 10, 52);

                // Draw all 478 points
                ctx.fillStyle = '#4dd9ac';
                for (let i = 0; i < numPoints; i++) {
                    const px = cx + (lms[i * 3] - faceCx) * scale;
                    const py = cy + (lms[i * 3 + 1] - faceCy) * scale;
                    // Mirror X so it maps exactly to the mirrored video feed
                    ctx.fillRect(width - px, py, 1.5, 1.5);
                }
            }

            animRef.current = requestAnimationFrame(draw);
        };

        animRef.current = requestAnimationFrame(draw);
        return () => cancelAnimationFrame(animRef.current);
    }, [session, videoRef, width, height]);

    return (
        <canvas 
            ref={canvasRef} 
            width={width} 
            height={height} 
            style={{ 
                background: '#0a0a18', 
                borderRadius: 8, 
                border: '1px solid #2a2a3e', 
                flexShrink: 0 
            }}
        />
    );
}
