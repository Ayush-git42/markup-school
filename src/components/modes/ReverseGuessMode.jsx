import React, { useMemo, useState } from 'react';
import { CheckCircle2, Eye, Plus, RotateCcw, Trash2, XCircle } from 'lucide-react';
import SandboxFrame from '../SandboxFrame';
import soundEngine from '../../utils/soundEngine';

export default function ReverseGuessMode({ challenge, onSolve, onFailAttempt, onSnapshotChange }) {
  const rg = challenge.reverseGuess || {
    targetSelector: '*',
    targetRuleHint: 'Inspect the target behavior and assemble the matching CSS declarations.',
    chips: [],
  };

  const [selectedChipIds, setSelectedChipIds] = useState([]);
  const [evalReport, setEvalReport] = useState({
    allPassed: false,
    passedCount: 0,
    totalCount: challenge.validationRules.length,
    results: [],
  });

  const selectedChips = useMemo(
    () => rg.chips.filter((c) => selectedChipIds.includes(c.id)),
    [rg.chips, selectedChipIds]
  );

  const assembledCss = useMemo(() => {
    const declarations = selectedChips
      .map((chip) => `  ${chip.property}: ${chip.value};`)
      .join('\n');
    return `${challenge.starterCss}\n${rg.targetSelector} {\n${declarations}\n}`;
  }, [challenge.starterCss, rg.targetSelector, selectedChips]);

  const toggleChip = (chipId) => {
    soundEngine.playClick();
    setSelectedChipIds((prev) =>
      prev.includes(chipId) ? prev.filter((id) => id !== chipId) : [...prev, chipId]
    );
  };

  const handleClear = () => {
    soundEngine.playClick();
    setSelectedChipIds([]);
  };

  const handleCheck = () => {
    if (evalReport.allPassed) {
      onSolve({ mode: 'reverse-guess', speedBonus: false });
    } else {
      soundEngine.playError();
      onFailAttempt?.(evalReport, challenge.starterHtml, assembledCss);
    }
  };

  return (
    <div className="space-y-5">
      {/* Reverse Visual Prompt */}
      <div className="rounded-2xl bg-[#14B8A6]/10 border border-[#14B8A6]/30 p-4 flex items-start gap-3">
        <div className="p-2 rounded-xl bg-[#14B8A6]/20 text-[#14B8A6] shrink-0">
          <Eye className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-[#14B8A6] font-bold">
            Reverse Visual Guess
          </p>
          <p className="text-sm text-slate-100 mt-1 leading-relaxed">{rg.targetRuleHint}</p>
        </div>
      </div>

      {/* Animated / Visual Target vs Student Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#14B8A6] font-semibold uppercase tracking-wider">
              Target Animation / Layout
            </span>
            <span className="text-slate-400">Study this output</span>
          </div>
          <SandboxFrame
            html={challenge.targetHtml}
            css={challenge.targetCss}
            title="Reverse Guess Target"
            heightClass="h-52"
          />
        </div>

        <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#FF6B2B] font-semibold uppercase tracking-wider">
              Your Assembled Preview
            </span>
            <span className="text-slate-300">
              {evalReport.passedCount}/{evalReport.totalCount} matched
            </span>
          </div>
          <SandboxFrame
            html={challenge.starterHtml}
            css={assembledCss}
            validationRules={challenge.validationRules}
            onEvaluate={(report) => {
              setEvalReport(report);
              onSnapshotChange?.({
                evalReport: report,
                html: challenge.starterHtml,
                css: assembledCss,
              });
            }}
            title="Reverse Guess Student"
            heightClass="h-52"
          />
        </div>
      </div>

      {/* Declaration Chip Builder + Checks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300">
              Tap CSS Declarations for <code className="text-[#FF6B2B]">{rg.targetSelector}</code>
            </span>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {rg.chips.map((chip) => {
              const active = selectedChipIds.includes(chip.id);
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => toggleChip(chip.id)}
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border font-mono text-xs transition-all ${
                    active
                      ? 'bg-[#FF6B2B]/20 border-[#FF6B2B] text-white'
                      : 'bg-[#1E232A] border-[#343D4B] text-slate-200 hover:border-slate-500'
                  }`}
                >
                  {active ? (
                    <Trash2 className="w-3.5 h-3.5 text-[#FF6B2B]" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 text-[#14B8A6]" />
                  )}
                  <span>
                    <span className="text-[#14B8A6]">{chip.property}</span>: {chip.value};
                  </span>
                </button>
              );
            })}
          </div>

          {/* Assembled Rule Preview */}
          <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-3.5 font-mono text-xs text-slate-200">
            <div className="text-slate-400 mb-1">/* Generated Declaration Block */</div>
            <div>
              <span className="text-[#FF6B2B]">{rg.targetSelector}</span> {'{'}
            </div>
            {selectedChips.length === 0 ? (
              <div className="pl-4 text-slate-500 italic">
                // Select CSS property chips above...
              </div>
            ) : (
              selectedChips.map((chip) => (
                <div key={chip.id} className="pl-4">
                  <span className="text-[#14B8A6]">{chip.property}</span>: {chip.value};
                </div>
              ))
            )}
            <div>{'}'}</div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Computed Verification
            </h3>
            <ul className="space-y-2">
              {evalReport.results.map((r) => (
                <li
                  key={r.id}
                  className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs ${
                    r.passed
                      ? 'bg-[#14B8A6]/10 border-[#14B8A6]/30 text-teal-100'
                      : 'bg-[#1E232A] border-[#343D4B] text-slate-300'
                  }`}
                >
                  {r.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0">
                    <p className="font-medium leading-snug">{r.label}</p>
                    <p className="text-[11px] font-mono text-slate-400 mt-0.5 truncate">
                      Observed: {r.actual}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={handleCheck}
            className={`w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
              evalReport.allPassed
                ? 'bg-[#14B8A6] hover:bg-[#19cbb6] text-[#0f172a] shadow-tealGlow'
                : 'bg-[#FF6B2B] hover:bg-[#ff7d45] text-white'
            }`}
          >
            {evalReport.allPassed ? 'Exact Match! Claim XP' : 'Verify Guess'}
          </button>
        </div>
      </div>
    </div>
  );
}
