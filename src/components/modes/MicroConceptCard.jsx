import React from 'react';
import { AlertTriangle, BookOpen, Code2, Play } from 'lucide-react';
import soundEngine from '../../utils/soundEngine';

/**
 * Displays the beginner-first mental model, minimal syntax example,
 * and Silent Bug Warning before/alongside every property challenge.
 */
export default function MicroConceptCard({
  challenge,
  compact = false,
  onStartPractice = null,
}) {
  if (!challenge?.microConcept) return null;
  const { mentalModel, syntax, silentBugWarning } = challenge.microConcept;

  return (
    <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 shadow-arcade space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-[#14B8A6]/15 border border-[#14B8A6]/30 text-[#14B8A6]">
            <BookOpen className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#14B8A6]">
              Micro-Concept · {challenge.property}
            </p>
            <h2 className="text-base font-bold text-white">{challenge.title}</h2>
          </div>
        </div>

        <span
          className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold ${
            challenge.isBoss
              ? 'bg-[#FF6B2B]/20 text-[#FF6B2B] border border-[#FF6B2B]/40'
              : 'bg-[#1E232A] text-slate-300 border border-[#343D4B]'
          }`}
        >
          {challenge.difficulty} · +{challenge.xpReward} XP
        </span>
      </div>

      {/* Plain-English Mental Model */}
      <p className="text-sm text-slate-200 leading-relaxed">{mentalModel}</p>

      {/* Minimal Syntax Snippet */}
      {!compact && (
        <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-3.5">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400 mb-2">
            <Code2 className="w-3.5 h-3.5 text-[#14B8A6]" />
            <span>Minimal Syntax</span>
          </div>
          <pre className="text-xs font-mono text-[#14B8A6] overflow-x-auto leading-relaxed">
            <code>{syntax}</code>
          </pre>
        </div>
      )}

      {/* Silent Bug Warning */}
      <div className="rounded-xl bg-[#FF6B2B]/10 border border-[#FF6B2B]/30 p-3.5 flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 text-[#FF6B2B] shrink-0 mt-0.5" />
        <div className="text-xs text-orange-100 leading-relaxed">
          <span className="font-bold text-[#FF6B2B] uppercase tracking-wider font-mono mr-1.5">
            Silent Bug Warning:
          </span>
          {silentBugWarning}
        </div>
      </div>

      {onStartPractice && (
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onStartPractice();
          }}
          className="w-full py-2.5 px-4 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-orangeGlow transition-all"
        >
          <Play className="w-4 h-4" />
          <span>Launch Interactive Practice</span>
        </button>
      )}
    </div>
  );
}
