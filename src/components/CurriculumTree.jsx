import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, Crown, Play, Sparkles } from 'lucide-react';
import { MODULES } from '../data/curriculum';
import soundEngine from '../utils/soundEngine';

const MODE_BADGES = {
  'target-match': 'Target Match',
  'bug-hunter': 'Bug Hunter',
  'speed-recall': 'Speed Recall',
  'reverse-guess': 'Reverse Guess',
};

export default function CurriculumTree({
  completedChallenges = [],
  onSelectChallenge,
  onOpenCustomDrill = null,
}) {
  const [languageFilter, setLanguageFilter] = useState('ALL');
  const completedSet = new Set(completedChallenges);

  const visibleModules = MODULES.filter((mod) =>
    languageFilter === 'ALL' ? true : mod.language === languageFilter
  );

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-white">
            Beginner-First Curriculum Tree
          </h2>
          <p className="text-xs text-slate-400">
            Language → Lecture Topic → Specific Property/Tag + Boss Mode
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {onOpenCustomDrill && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenCustomDrill();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#14B8A6]/15 border border-[#14B8A6]/40 text-xs font-mono font-semibold text-[#14B8A6] hover:bg-[#14B8A6]/25 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Custom AI Drill</span>
            </button>
          )}

          {/* Language Filter Pills */}
          <div className="inline-flex p-1 rounded-xl bg-[#262D37] border border-[#343D4B]">
            {['ALL', 'HTML5', 'CSS3'].map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setLanguageFilter(lang);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-all ${
                  languageFilter === lang
                    ? 'bg-[#FF6B2B] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {lang === 'ALL' ? 'All (8 Modules)' : lang}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleModules.map((mod) => {
          const cleared = mod.challenges.filter((c) => completedSet.has(c.id)).length;
          return (
            <div
              key={mod.id}
              className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 shadow-arcade flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      mod.language === 'HTML5'
                        ? 'bg-[#FF6B2B]/15 text-[#FF6B2B]'
                        : 'bg-[#14B8A6]/15 text-[#14B8A6]'
                    }`}
                  >
                    {mod.language} · Module {mod.number}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {cleared} / {mod.challenges.length} cleared
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-white mt-2">{mod.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{mod.subtitle}</p>

                <ul className="mt-4 space-y-2">
                  {mod.challenges.map((ch) => {
                    const done = completedSet.has(ch.id);
                    return (
                      <li key={ch.id}>
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            onSelectChallenge(ch);
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-left transition-all ${
                            done
                              ? 'bg-[#14B8A6]/10 border-[#14B8A6]/40 hover:border-[#14B8A6]'
                              : ch.isBoss
                                ? 'bg-[#FF6B2B]/10 border-[#FF6B2B]/40 hover:border-[#FF6B2B]'
                                : 'bg-[#1E232A] border-[#343D4B] hover:border-slate-500'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {done ? (
                              <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0" />
                            ) : ch.isBoss ? (
                              <Crown className="w-4 h-4 text-[#FF6B2B] shrink-0" />
                            ) : (
                              <Play className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            )}
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-white truncate">
                                {ch.title}
                              </p>
                              <p className="text-[10px] font-mono text-slate-400 truncate">
                                {ch.property} · {MODE_BADGES[ch.mode]}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span
                              className={`text-[10px] font-mono font-bold ${
                                ch.isBoss ? 'text-[#FF6B2B]' : 'text-slate-400'
                              }`}
                            >
                              +{ch.xpReward} XP
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
