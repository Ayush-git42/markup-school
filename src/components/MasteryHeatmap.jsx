import React from 'react';
import { MODULES } from '../data/curriculum';
import soundEngine from '../utils/soundEngine';

/**
 * 48-tile Mastery Heatmap (8 modules × 6 challenges).
 * Strictly zero-demo-data: every unpracticed tile renders Red until completed in Firestore.
 */
export default function MasteryHeatmap({ completedChallenges = [], onSelectChallenge }) {
  const completedSet = new Set(completedChallenges);
  const masteredCount = completedSet.size;

  return (
    <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 shadow-arcade space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-white">48-Skill Mastery Heatmap</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Click any tile to launch its Micro-Concept &amp; sandbox drill.
          </p>
        </div>

        <div className="flex items-center gap-4 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-red-300">
            <span className="w-3 h-3 rounded bg-red-500/30 border border-red-500/60" />
            Unpracticed ({48 - masteredCount})
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#14B8A6]">
            <span className="w-3 h-3 rounded bg-[#14B8A6]/35 border border-[#14B8A6]" />
            Mastered ({masteredCount})
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {MODULES.map((mod) => (
          <div
            key={mod.id}
            className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-3 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono font-bold text-slate-300 truncate">
                M{mod.number}. {mod.title}
              </span>
              <span className="text-[10px] font-mono text-slate-400 shrink-0">
                {mod.challenges.filter((c) => completedSet.has(c.id)).length}/6
              </span>
            </div>

            <div className="grid grid-cols-6 gap-1.5">
              {mod.challenges.map((ch, idx) => {
                const mastered = completedSet.has(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    title={`${ch.title} (${mastered ? 'Mastered' : 'Unpracticed'})`}
                    onClick={() => {
                      soundEngine.playClick();
                      onSelectChallenge(ch);
                    }}
                    className={`h-8 rounded-lg border font-mono text-[10px] font-bold transition-transform hover:scale-105 ${
                      mastered
                        ? 'bg-[#14B8A6]/25 border-[#14B8A6] text-[#14B8A6]'
                        : 'bg-red-500/15 border-red-500/40 text-red-300 hover:border-[#FF6B2B]'
                    }`}
                  >
                    {ch.isBoss ? 'B' : idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
