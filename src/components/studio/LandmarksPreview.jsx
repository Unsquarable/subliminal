import React, { useRef, useEffect } from 'react';

export function LandmarksPreview({ session, videoRef }) {
    const canvasRef = useRef(null);
    const animRef = useRef(null);

    useEffect(() => {
        if (!session?.frames || !canvasRef.current) return;
        const ctx = canvasRef.current.getContext('2d');
        const frames = session.frames;
        if (frames.length === 0) return;

        const draw = () => {
            if (!videoRef?.current) {
                animRef.current = requestAnimationFrame(draw);
                return;
            }
            
            const tMs = videoRef.current.currentTime * 1000;
            const width = canvasRef.current.width;
            const height = canvasRef.current.height;
            
            let closest = frames[0];
            let minDist = Infinity;
            
            // Full robust scan without break, guarantees finding the absolute closest frame
            for (let i = 0; i < frames.length; i++) {
                const dist = Math.abs(frames[i].t - tMs);
                if (dist < minDist) {
                    minDist = dist;
                    closest = frames[i];
                }
            }

            ctx.clearRect(0, 0, width, height);
            
            if (closest?.landmarks) { 
                const lms = closest.landmarks;
                const numPoints = lms.length / 3;

                // Auto-scale the face bounding box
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

                // Draw PiP background and label
                ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
                ctx.fillRect(0, 0, width, height);

                ctx.fillStyle = '#fff';
                ctx.font = '10px monospace';
                ctx.fillText('ML FEATURES', 8, 16);
                
                const [p, y, r] = closest.pose || [0,0,0];
                ctx.fillText(`P:${Math.round(p)} Y:${Math.round(y)} R:${Math.round(r)}`, 8, 30);
                
                ctx.fillStyle = minDist > 300 ? '#f87171' : '#4ade80';
                ctx.fillText(`Δ:${Math.round(minDist)}ms`, 8, 44);

                // Draw points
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
    }, [session, videoRef]);

    return (
        <canvas 
            ref={canvasRef} 
            width={160} 
            height={160} 
            style={{ 
                position: 'absolute',
                top: 12,
                right: 12,
                borderRadius: 8, 
                border: '1px solid rgba(255,255,255,0.2)', 
                pointerEvents: 'none',
                boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
            }}
        />
    );
}
