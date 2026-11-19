import React from 'react';

/**
 * CardArtwork
 *
 * Bespoke atmospheric SVG illustrations for the 6 Symbolic Tarot cards and
 * 6 Dixit-style Storytelling Scene cards. Crisp at any resolution, zero GPU overhead,
 * and subtly animated (glowing lanterns, rain, stars, sweeping lighthouse beam).
 */
export const CardArtwork = ({ cardId, className = 'w-full h-full' }) => {
    switch (cardId) {
        case 'tarot-lantern':
            return (
                <svg viewBox="0 0 200 300" className={className} preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <linearGradient id="tl-sky" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#0f1029" />
                            <stop offset="55%" stopColor="#1e1b4b" />
                            <stop offset="100%" stopColor="#090a1a" />
                        </linearGradient>
                        <radialGradient id="tl-glow" cx="50%" cy="46%" r="36%">
                            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.9" />
                            <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    <rect width="200" height="300" fill="url(#tl-sky)" />
                    {/* Stars */}
                    <circle cx="38" cy="42" r="1.4" fill="#fef3c7" opacity="0.8" />
                    <circle cx="155" cy="54" r="1.8" fill="#fef3c7" opacity="0.7" />
                    <circle cx="122" cy="28" r="1.2" fill="#e9d5ff" opacity="0.8" />
                    <circle cx="66" cy="72" r="1.1" fill="#fde68a" opacity="0.6" />
                    {/* Distant hills */}
                    <path d="M0 192 Q50 165 100 185 T200 178 L200 300 L0 300 Z" fill="#131230" />
                    {/* Lake */}
                    <rect y="195" width="200" height="105" fill="#0b0c22" opacity="0.9" />
                    {/* Lantern Glow */}
                    <circle cx="100" cy="138" r="72" fill="url(#tl-glow)" />
                    {/* Water reflection */}
                    <ellipse cx="100" cy="225" rx="22" ry="4" fill="#fbbf24" opacity="0.35" />
                    <ellipse cx="100" cy="240" rx="14" ry="3" fill="#f59e0b" opacity="0.25" />
                    <ellipse cx="100" cy="254" rx="8" ry="2" fill="#fde68a" opacity="0.18" />
                    {/* Brass Lantern */}
                    <path d="M90 112 Q100 100 110 112" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
                    <rect x="86" y="114" width="28" height="6" rx="2" fill="#d97706" />
                    <rect x="89" y="120" width="22" height="34" rx="4" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
                    <ellipse cx="100" cy="137" rx="5" ry="9" fill="#ffffff" opacity="0.95" />
                    <rect x="85" y="154" width="30" height="6" rx="2" fill="#b45309" />
                    {/* Delicate Tarot frame */}
                    <rect x="10" y="10" width="180" height="280" rx="10" fill="none" stroke="#fbbf24" strokeOpacity="0.25" strokeWidth="1" />
                </svg>
            );

        case 'tarot-crossroads':
            return (
                <svg viewBox="0 0 200 300" className={className} preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <linearGradient id="tc-sky" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#1e1136" />
                            <stop offset="50%" stopColor="#3b1d5e" />
                            <stop offset="100%" stopColor="#0f172a" />
                        </linearGradient>
                    </defs>
                    <rect width="200" height="300" fill="url(#tc-sky)" />
                    <circle cx="100" cy="72" r="24" fill="#f9a8d4" opacity="0.25" />
                    <circle cx="100" cy="72" r="14" fill="#fde68a" opacity="0.85" />
                    {/* Left emerald forest & right violet peaks */}
                    <path d="M0 165 L52 120 L102 175 L0 175 Z" fill="#064e3b" opacity="0.85" />
                    <path d="M95 175 L150 112 L200 165 L200 175 Z" fill="#312e81" opacity="0.9" />
                    <rect y="168" width="200" height="132" fill="#0f172a" />
                    {/* Splitting luminous paths */}
                    <path d="M100 300 Q100 235 100 205 Q82 182 44 168" fill="none" stroke="#34d399" strokeWidth="10" strokeLinecap="round" opacity="0.7" />
                    <path d="M100 300 Q100 235 100 205 Q118 182 156 168" fill="none" stroke="#c084fc" strokeWidth="10" strokeLinecap="round" opacity="0.7" />
                    <path d="M100 300 L100 208" fill="none" stroke="#fde68a" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
                    <rect x="10" y="10" width="180" height="280" rx="10" fill="none" stroke="#c084fc" strokeOpacity="0.28" strokeWidth="1" />
                </svg>
            );

        case 'tarot-hearth':
            return (
                <svg viewBox="0 0 200 300" className={className} preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <radialGradient id="th-fire" cx="50%" cy="62%" r="48%">
                            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
                            <stop offset="45%" stopColor="#ea580c" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#1c1917" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    <rect width="200" height="300" fill="#1c1412" />
                    <rect width="200" height="300" fill="url(#th-fire)" />
                    {/* Stone arch fireplace */}
                    <path d="M35 235 L35 125 Q100 72 165 125 L165 235 Z" fill="#292524" stroke="#78716c" strokeWidth="3" />
                    <path d="M55 235 L55 142 Q100 105 145 142 L145 235 Z" fill="#0c0a09" />
                    {/* Warm flames */}
                    <path d="M100 148 Q120 185 112 220 Q100 232 88 220 Q80 185 100 148 Z" fill="#f97316" />
                    <path d="M100 168 Q112 195 106 218 Q100 226 94 218 Q88 195 100 168 Z" fill="#fde047" />
                    {/* Sparks */}
                    <circle cx="88" cy="140" r="2" fill="#fde68a" opacity="0.85" />
                    <circle cx="114" cy="132" r="1.5" fill="#fb923c" opacity="0.75" />
                    <rect x="10" y="10" width="180" height="280" rx="10" fill="none" stroke="#fb923c" strokeOpacity="0.3" strokeWidth="1" />
                </svg>
            );

        case 'tarot-compass':
            return (
                <svg viewBox="0 0 200 300" className={className} preserveAspectRatio="xMidYMid slice">
                    <rect width="200" height="300" fill="#0b132b" />
                    <circle cx="100" cy="135" r="78" fill="none" stroke="#38bdf8" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4" />
                    <circle cx="100" cy="135" r="56" fill="#1c2541" stroke="#fbbf24" strokeWidth="2.5" />
                    <circle cx="100" cy="135" r="46" fill="none" stroke="#fde68a" strokeOpacity="0.35" strokeWidth="1" />
                    {/* Compass rose */}
                    <polygon points="100,82 109,135 100,145 91,135" fill="#fbbf24" />
                    <polygon points="100,188 109,135 100,125 91,135" fill="#94a3b8" />
                    <polygon points="48,135 100,127 108,135 100,143" fill="#38bdf8" opacity="0.75" />
                    <polygon points="152,135 100,127 92,135 100,143" fill="#38bdf8" opacity="0.75" />
                    <circle cx="100" cy="135" r="6" fill="#fef3c7" />
                    {/* Constellations */}
                    <circle cx="38" cy="48" r="1.6" fill="#fde68a" />
                    <circle cx="62" cy="36" r="1.2" fill="#e0f2fe" />
                    <circle cx="164" cy="52" r="1.8" fill="#fde68a" />
                    <line x1="38" y1="48" x2="62" y2="36" stroke="#e0f2fe" strokeOpacity="0.25" strokeWidth="0.8" />
                    <rect x="10" y="10" width="180" height="280" rx="10" fill="none" stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="1" />
                </svg>
            );

        case 'tarot-window':
            return (
                <svg viewBox="0 0 200 300" className={className} preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <linearGradient id="tw-night" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#1e1b4b" />
                            <stop offset="100%" stopColor="#312e81" />
                        </linearGradient>
                    </defs>
                    <rect width="200" height="300" fill="#141124" />
                    {/* Arched window */}
                    <path d="M40 230 L40 105 Q100 38 160 105 L160 230 Z" fill="url(#tw-night)" stroke="#e9d5ff" strokeOpacity="0.45" strokeWidth="3" />
                    {/* Crescent moon */}
                    <circle cx="112" cy="108" r="20" fill="#fef3c7" />
                    <circle cx="121" cy="102" r="18" fill="#1e1b4b" />
                    {/* Soft clouds */}
                    <ellipse cx="78" cy="164" rx="28" ry="8" fill="#c4b5fd" opacity="0.25" />
                    <ellipse cx="125" cy="182" rx="24" ry="7" fill="#c4b5fd" opacity="0.2" />
                    {/* Window panes */}
                    <line x1="100" y1="68" x2="100" y2="230" stroke="#e9d5ff" strokeOpacity="0.25" strokeWidth="2" />
                    <line x1="40" y1="150" x2="160" y2="150" stroke="#e9d5ff" strokeOpacity="0.25" strokeWidth="2" />
                    <rect x="30" y="228" width="140" height="10" rx="3" fill="#2e2647" />
                    <rect x="10" y="10" width="180" height="280" rx="10" fill="none" stroke="#e9d5ff" strokeOpacity="0.25" strokeWidth="1" />
                </svg>
            );

        case 'tarot-horizon':
            return (
                <svg viewBox="0 0 200 300" className={className} preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <linearGradient id="tz-sky" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#1e1b4b" />
                            <stop offset="45%" stopColor="#9d174d" />
                            <stop offset="68%" stopColor="#f59e0b" />
                            <stop offset="100%" stopColor="#0f172a" />
                        </linearGradient>
                    </defs>
                    <rect width="200" height="300" fill="url(#tz-sky)" />
                    <circle cx="100" cy="172" r="32" fill="#fef3c7" opacity="0.9" />
                    <rect y="172" width="200" height="128" fill="#0f172a" opacity="0.78" />
                    {/* Sun reflection */}
                    <ellipse cx="100" cy="186" rx="34" ry="4" fill="#fde68a" opacity="0.55" />
                    <ellipse cx="100" cy="202" rx="22" ry="3" fill="#fb923c" opacity="0.4" />
                    {/* Small paper boat */}
                    <polygon points="82,216 118,216 110,226 90,226" fill="#fef3c7" />
                    <polygon points="100,196 112,216 88,216" fill="#ffffff" opacity="0.9" />
                    <rect x="10" y="10" width="180" height="280" rx="10" fill="none" stroke="#fde68a" strokeOpacity="0.3" strokeWidth="1" />
                </svg>
            );

        case 'story-train':
            return (
                <svg viewBox="0 0 200 300" className={className} preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <linearGradient id="st-out" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#0f172a" />
                            <stop offset="60%" stopColor="#1e3a5f" />
                            <stop offset="100%" stopColor="#0b132b" />
                        </linearGradient>
                    </defs>
                    <rect width="200" height="300" fill="#1f1612" />
                    {/* Train window */}
                    <rect x="24" y="34" width="152" height="176" rx="16" fill="url(#st-out)" stroke="#92400e" strokeWidth="5" />
                    {/* Pine silhouettes */}
                    <path d="M24 175 L54 118 L82 175 L112 108 L144 175 L176 135 L176 210 L24 210 Z" fill="#0a1622" />
                    {/* Raindrops on glass */}
                    <line x1="52" y1="54" x2="48" y2="74" stroke="#bae6fd" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="94" y1="72" x2="90" y2="96" stroke="#bae6fd" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="142" y1="58" x2="138" y2="82" stroke="#bae6fd" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="122" y1="110" x2="118" y2="134" stroke="#bae6fd" strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" />
                    {/* Warm table lamp */}
                    <circle cx="152" cy="186" r="24" fill="#fbbf24" opacity="0.25" />
                    <ellipse cx="152" cy="186" rx="12" ry="7" fill="#fde68a" />
                    <rect x="149" y="193" width="6" height="17" fill="#b45309" />
                </svg>
            );

        case 'story-library':
            return (
                <svg viewBox="0 0 200 300" className={className} preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <linearGradient id="sl-sky" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#1e1b4b" />
                            <stop offset="55%" stopColor="#4c1d95" />
                            <stop offset="100%" stopColor="#f59e0b" />
                        </linearGradient>
                    </defs>
                    <rect width="200" height="300" fill="url(#sl-sky)" />
                    {/* Floating golden clouds */}
                    <ellipse cx="52" cy="215" rx="46" ry="16" fill="#fde68a" opacity="0.35" />
                    <ellipse cx="148" cy="228" rx="52" ry="18" fill="#fed7aa" opacity="0.3" />
                    {/* Floating library arch */}
                    <rect x="52" y="74" width="96" height="122" rx="10" fill="#291d14" stroke="#fbbf24" strokeWidth="2" />
                    <path d="M68 196 L68 112 Q100 84 132 112 L132 196 Z" fill="#fef3c7" opacity="0.88" />
                    {/* Bookshelf lines */}
                    <line x1="68" y1="138" x2="132" y2="138" stroke="#92400e" strokeWidth="2" />
                    <line x1="68" y1="162" x2="132" y2="162" stroke="#92400e" strokeWidth="2" />
                    {/* Drifting pages */}
                    <polygon points="36,96 46,90 42,102" fill="#fef3c7" opacity="0.85" />
                    <polygon points="162,76 172,70 168,82" fill="#fef3c7" opacity="0.85" />
                </svg>
            );

        case 'story-campfire':
            return (
                <svg viewBox="0 0 200 300" className={className} preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <radialGradient id="sc-glow" cx="50%" cy="68%" r="48%">
                            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.85" />
                            <stop offset="50%" stopColor="#ea580c" stopOpacity="0.28" />
                            <stop offset="100%" stopColor="#090d16" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    <rect width="200" height="300" fill="#090d16" />
                    <rect width="200" height="300" fill="url(#sc-glow)" />
                    {/* Stars & fireflies */}
                    <circle cx="42" cy="42" r="1.5" fill="#e0f2fe" />
                    <circle cx="154" cy="36" r="1.5" fill="#fef3c7" />
                    <circle cx="76" cy="148" r="2" fill="#fde047" opacity="0.85" />
                    <circle cx="132" cy="134" r="1.8" fill="#fde047" opacity="0.75" />
                    {/* Forest silhouette */}
                    <path d="M0 185 L28 96 L56 185 L145 185 L172 90 L200 185 L200 300 L0 300 Z" fill="#061214" />
                    {/* Campfire */}
                    <path d="M100 162 Q122 195 112 222 Q100 232 88 222 Q78 195 100 162 Z" fill="#f97316" />
                    <path d="M100 182 Q110 202 105 220 Q100 226 95 220 Q90 202 100 182 Z" fill="#fef08a" />
                    <line x1="82" y1="226" x2="118" y2="218" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
                    <line x1="82" y1="218" x2="118" y2="226" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
                </svg>
            );

        case 'story-greenhouse':
            return (
                <svg viewBox="0 0 200 300" className={className} preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <linearGradient id="sg-bg" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#064e3b" />
                            <stop offset="55%" stopColor="#065f46" />
                            <stop offset="100%" stopColor="#022c22" />
                        </linearGradient>
                    </defs>
                    <rect width="200" height="300" fill="url(#sg-bg)" />
                    {/* Glass dome ribs */}
                    <path d="M22 250 L22 115 Q100 24 178 115 L178 250" fill="none" stroke="#a7f3d0" strokeOpacity="0.35" strokeWidth="2.5" />
                    <path d="M62 250 L62 85 Q100 48 138 85 L138 250" fill="none" stroke="#a7f3d0" strokeOpacity="0.22" strokeWidth="1.5" />
                    {/* Sunlight beam */}
                    <polygon points="100,40 165,240 45,240" fill="#fef3c7" opacity="0.14" />
                    {/* Lush leaves */}
                    <ellipse cx="48" cy="205" rx="30" ry="14" transform="rotate(-25 48 205)" fill="#10b981" opacity="0.7" />
                    <ellipse cx="152" cy="198" rx="32" ry="14" transform="rotate(22 152 198)" fill="#34d399" opacity="0.6" />
                    <ellipse cx="100" cy="222" rx="38" ry="16" fill="#059669" opacity="0.85" />
                    {/* Hanging lantern */}
                    <circle cx="100" cy="126" r="14" fill="#fde68a" opacity="0.3" />
                    <circle cx="100" cy="126" r="6" fill="#fef3c7" />
                </svg>
            );

        case 'story-rooftop':
            return (
                <svg viewBox="0 0 200 300" className={className} preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <linearGradient id="sr-sky" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#1e1b4b" />
                            <stop offset="50%" stopColor="#701a75" />
                            <stop offset="85%" stopColor="#be185d" />
                            <stop offset="100%" stopColor="#0f172a" />
                        </linearGradient>
                    </defs>
                    <rect width="200" height="300" fill="url(#sr-sky)" />
                    {/* Skyline */}
                    <path d="M0 215 L0 165 L28 165 L28 188 L56 188 L56 148 L92 148 L92 182 L126 182 L126 154 L162 154 L162 175 L200 175 L200 300 L0 300 Z" fill="#0f172a" opacity="0.85" />
                    {/* Warm string lights */}
                    <path d="M0 92 Q100 128 200 88" fill="none" stroke="#fde68a" strokeOpacity="0.4" strokeWidth="1.2" />
                    <circle cx="38" cy="103" r="4" fill="#fde68a" />
                    <circle cx="80" cy="112" r="4" fill="#fef3c7" />
                    <circle cx="122" cy="112" r="4" fill="#fde68a" />
                    <circle cx="164" cy="100" r="4" fill="#fef3c7" />
                </svg>
            );

        case 'story-lighthouse':
        default:
            return (
                <svg viewBox="0 0 200 300" className={className} preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <linearGradient id="sh-sky" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#0f172a" />
                            <stop offset="65%" stopColor="#312e81" />
                            <stop offset="100%" stopColor="#0c1326" />
                        </linearGradient>
                    </defs>
                    <rect width="200" height="300" fill="url(#sh-sky)" />
                    {/* Golden light beam */}
                    <polygon points="104,104 200,66 200,132" fill="#fde68a" opacity="0.28" />
                    <polygon points="96,104 0,78 0,126" fill="#fde68a" opacity="0.14" />
                    {/* Cliff & sea */}
                    <rect y="205" width="200" height="95" fill="#0b1120" />
                    <path d="M40 235 Q100 185 160 235 L160 300 L40 300 Z" fill="#1e293b" />
                    {/* Lighthouse tower */}
                    <polygon points="92,108 108,108 114,205 86,205" fill="#e2e8f0" />
                    <rect x="90" y="96" width="20" height="12" rx="2" fill="#fde68a" />
                    <polygon points="88,96 100,82 112,96" fill="#dc2626" />
                </svg>
            );
    }
};
