import React from 'react';
import { CardArtwork } from './CardArtwork.jsx';

const STATUS_STYLES = {
    confirmed: {
        label: 'Confirmed',
        classes: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
    },
    corrected: {
        label: 'Revised',
        classes: 'bg-amber-500/15 text-amber-200 border-amber-400/30'
    },
    uncertain: {
        label: 'Uncertain',
        classes: 'bg-purple-500/15 text-purple-200 border-purple-400/30'
    }
};

/**
 * BeliefRecapPanel
 *
 * Displays what the Oracle currently believes about the recognized user, along with
 * confidence meters, observed facial evidence, and a trigger to test the recap live.
 */
export const BeliefRecapPanel = ({
    profile,
    beliefs = [],
    isOpen,
    onToggleOpen,
    onTestRecapNow,
    onForgetUser,
    canTestRecap = false
}) => {
    const accent = profile?.palette?.iris || '#a855f7';

    return (
        <>
            {/* Mobile / Collapsed Toggle Button */}
            <button
                type="button"
                onClick={onToggleOpen}
                className="fixed top-4 right-4 z-40 px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white/90 text-xs font-medium backdrop-blur-md flex items-center gap-2 cursor-pointer transition-all"
            >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
                <span>Insights ({beliefs.length})</span>
            </button>

            {/* Drawer Panel */}
            <aside
                className={`fixed top-16 right-4 bottom-20 z-30 w-80 max-w-[calc(100vw-2rem)] rounded-3xl bg-[#0d0d16]/85 border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
                    isOpen ? 'translate-x-0 opacity-100' : 'translate-x-[115%] opacity-0 pointer-events-none'
                }`}
            >
                {/* Header */}
                <div className="px-5 py-4 border-b border-white/10">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-semibold text-white">What I Believe About You</h2>
                        {profile && (
                            <span className="text-[11px] text-white/50">
                                Visit #{profile.sessionCount || 1}
                            </span>
                        )}
                    </div>
                    {profile && (
                        <div className="flex items-center gap-2 mt-1.5">
                            <span
                                className="w-2.5 h-2.5 rounded-full"
                                style={{ backgroundColor: accent }}
                            />
                            <span className="text-xs text-white/75 truncate">{profile.label}</span>
                        </div>
                    )}
                </div>

                {/* Beliefs List */}
                <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5">
                    {beliefs.length === 0 ? (
                        <div className="text-xs text-white/45 text-center py-10 px-4 leading-relaxed">
                            No beliefs formed yet. React naturally to the eye&apos;s statements—nod,
                            shake your head, smile, or stay skeptical—and watch your profile take shape.
                        </div>
                    ) : (
                        beliefs.map((belief) => {
                            const style = STATUS_STYLES[belief.status] || STATUS_STYLES.uncertain;
                            const pct = Math.round((belief.confidence || 0.5) * 100);
                            return (
                                <div
                                    key={belief.id}
                                    className="p-3 rounded-2xl bg-white/[0.04] border border-white/8 flex gap-2.5"
                                >
                                    {belief.cardId && (
                                        <div className="w-10 h-15 rounded-lg overflow-hidden border border-white/15 shrink-0 self-center">
                                            <CardArtwork cardId={belief.cardId} className="w-full h-full" />
                                        </div>
                                    )}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between gap-2 mb-1.5">
                                            <span className="text-[10px] uppercase tracking-wider text-white/45 font-semibold truncate">
                                                {belief.cardTitle || belief.category || 'Trait'}
                                            </span>
                                            <span className={`text-[10px] px-2 py-0.5 rounded-full border shrink-0 ${style.classes}`}>
                                                {style.label}
                                            </span>
                                        </div>
                                        <p className="text-xs text-white/90 leading-snug mb-2">
                                            {belief.claim}
                                        </p>
                                        {/* Confidence Bar */}
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                                                <div
                                                    className="h-full rounded-full transition-all duration-500"
                                                    style={{ width: `${pct}%`, backgroundColor: accent }}
                                                />
                                            </div>
                                            <span className="text-[10px] font-mono text-white/55">{pct}%</span>
                                        </div>
                                        {belief.evidence && (
                                            <div className="text-[10px] text-white/45 truncate" title={belief.evidence}>
                                                Read from: {belief.evidence}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Footer Controls */}
                <div className="p-3.5 border-t border-white/10 flex flex-col gap-2">
                    <button
                        type="button"
                        disabled={!canTestRecap}
                        onClick={onTestRecapNow}
                        className="w-full py-2 px-3 rounded-xl bg-purple-600/80 hover:bg-purple-500 disabled:opacity-35 disabled:cursor-not-allowed text-white text-xs font-medium transition-colors cursor-pointer"
                    >
                        Test My Understanding
                    </button>
                    {profile && (
                        <button
                            type="button"
                            onClick={onForgetUser}
                            className="w-full py-1.5 px-3 rounded-xl bg-white/[0.04] hover:bg-rose-500/20 text-white/60 hover:text-rose-200 text-[11px] transition-colors cursor-pointer"
                        >
                            Forget About Me
                        </button>
                    )}
                </div>
            </aside>
        </>
    );
};
