import React from 'react';

// Simple Line Graph Component
export const LineGraph = ({ data, label, color, unit, height = 60 }) => {
    if (!data || data.length === 0) {
        return (
            <div className="flex items-center justify-center text-xs text-[var(--text-secondary)]" style={{ height: `${height}px` }}>
                Collecting data...
            </div>
        );
    }

    const max = Math.max(...data, 1);
    const min = Math.min(...data, 0);
    const range = max - min || 1;

    // Normalize data to 0-100 scale
    const points = data.map((value, index) => {
        const x = (index / (data.length - 1 || 1)) * 100;
        const y = 100 - ((value - min) / range) * 100;
        return `${x},${y}`;
    }).join(' ');

    const lastValue = data[data.length - 1] || 0;

    return (
        <div className="space-y-2">
            <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-[var(--text-secondary)]">{label}</span>
                <span className="text-lg font-mono font-bold" style={{ color }}>{Math.round(lastValue)}{unit}</span>
            </div>
            <svg viewBox="0 0 100 100" className="w-full" style={{ height: `${height}px` }} preserveAspectRatio="none">
                <polyline
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    points={points}
                    vectorEffect="non-scaling-stroke"
                />
                <polyline
                    fill={color}
                    fillOpacity="0.1"
                    stroke="none"
                    points={`0,100 ${points} 100,100`}
                />
            </svg>
        </div>
    );
};

// Compact Metric Card for Grid
export const CompactMetricCard = ({ label, value, unit, color, icon }) => {
    return (
        <div className="bg-[var(--bg-tertiary)] p-3 rounded-lg border border-[var(--border)] elevation-1">
            <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-[var(--text-secondary)]">{label}</span>
                {icon && <span className="text-lg">{icon}</span>}
            </div>
            <div className="flex items-baseline gap-1">
                <span
                    className={`font-mono font-bold ${typeof value === 'string' ? 'text-lg' : 'text-2xl'}`}
                    style={{ color }}
                >
                    {typeof value === 'string' ? value : (typeof value === 'number' && !isNaN(value) ? value : '--')}
                </span>
                <span className="text-xs text-[var(--text-secondary)]">{unit}</span>
            </div>
        </div>
    );
};
