import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, RotateCcw, XCircle, Zap } from 'lucide-react';
import SandboxFrame from '../SandboxFrame';
import soundEngine from '../../utils/soundEngine';

function applySlots(template, selections) {
  let result = template || '';
  Object.entries(selections).forEach(([slotId, token]) => {
    result = result.replaceAll(`{{${slotId}}}`, token || '');
  });
  result = result.replace(/\{\{SLOT_\d+\}\}/g, '');
  return result;
}

export default function SpeedRecallMode({ challenge, onSolve, onFailAttempt, onSnapshotChange }) {
  const config = challenge.speedRecall || {
    timeLimitSec: 30,
    templateHtml: challenge.starterHtml,
    templateCss: challenge.starterCss,
    slots: [],
  };

  const [selections, setSelections] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(config.timeLimitSec || 30);
  const [timerActive, setTimerActive] = useState(true);
  const [evalReport, setEvalReport] = useState({
    allPassed: false,
    passedCount: 0,
    totalCount: challenge.validationRules.length,
    results: [],
  });

  useEffect(() => {
    if (!timerActive || secondsLeft <= 0) return undefined;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerActive, secondsLeft]);

  const compiledHtml = useMemo(
    () => applySlots(config.templateHtml, selections),
    [config.templateHtml, selections]
  );
  const compiledCss = useMemo(
    () => applySlots(config.templateCss, selections),
    [config.templateCss, selections]
  );

  const handleSelectOption = (slotId, token) => {
    soundEngine.playClick();
    setSelections((prev) => ({ ...prev, [slotId]: token }));
  };

  const handleRestartTimer = () => {
    soundEngine.playClick();
    setSelections({});
    setSecondsLeft(config.timeLimitSec || 30);
    setTimerActive(true);
  };

  const handleSubmit = () => {
    if (evalReport.allPassed) {
      setTimerActive(false);
      onSolve({
        mode: 'speed-recall',
        speedBonus: secondsLeft > 0,
        secondsLeft,
      });
    } else {
      soundEngine.playError();
      onFailAttempt?.(evalReport, compiledHtml, compiledCss);
    }
  };

  const timerUrgent = secondsLeft <= 8 && secondsLeft > 0;

  return (
    <div className="space-y-5">
      {/* Arcade Countdown Banner */}
      <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className={`px-3.5 py-2 rounded-xl border font-mono text-lg font-extrabold flex items-center gap-2 ${
              secondsLeft === 0
                ? 'bg-red-500/15 border-red-500/40 text-red-300'
                : timerUrgent
                  ? 'bg-[#FF6B2B]/20 border-[#FF6B2B] text-[#FF6B2B] animate-pulse'
                  : 'bg-[#1E232A] border-[#343D4B] text-[#14B8A6]'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{secondsLeft}s</span>
          </div>
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#FF6B2B] font-bold">
              Speed-Attribute Recall
            </p>
            <p className="text-xs text-slate-300 mt-0.5">
              {secondsLeft > 0
                ? 'Snap the exact tokens before 0s for +25 Speed Bonus XP!'
                : 'Time expired — you can still finish or restart the 30s clock for bonus XP.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRestartTimer}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E232A] border border-[#343D4B] text-xs font-mono text-slate-300 hover:text-white"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restart 30s</span>
        </button>
      </div>

      {/* Live Widget Preview + Slot Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#14B8A6] font-semibold uppercase tracking-wider">
                Live UI Widget
              </span>
              <span className="text-slate-400">
                {evalReport.passedCount}/{evalReport.totalCount} active
              </span>
            </div>
            <SandboxFrame
              html={compiledHtml}
              css={compiledCss}
              validationRules={challenge.validationRules}
              onEvaluate={(report) => {
                setEvalReport(report);
                onSnapshotChange?.({ evalReport: report, html: compiledHtml, css: compiledCss });
              }}
              title="Speed Recall Widget"
              heightClass="h-48"
            />
          </div>

          <ul className="space-y-1.5">
            {evalReport.results.map((r) => (
              <li
                key={r.id}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs ${
                  r.passed
                    ? 'bg-[#14B8A6]/10 border-[#14B8A6]/30 text-teal-100'
                    : 'bg-[#262D37] border-[#343D4B] text-slate-300'
                }`}
              >
                {r.passed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#14B8A6] shrink-0" />
                ) : (
                  <XCircle className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                )}
                <span>{r.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Snap-On Attribute Slots */}
        <div className="lg:col-span-7 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            {config.slots.map((slot, index) => (
              <div
                key={slot.id}
                className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-slate-300">
                    Slot {index + 1}: {slot.label}
                  </span>
                  <span className="text-[11px] font-mono text-[#FF6B2B]">
                    {selections[slot.id] ? 'Snapped' : 'Choose token'}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {slot.options.map((opt) => {
                    const selected = selections[slot.id] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectOption(slot.id, opt)}
                        className={`px-3 py-1.5 rounded-lg font-mono text-xs border transition-all text-left ${
                          selected
                            ? 'bg-[#FF6B2B] border-[#FF6B2B] text-white shadow-orangeGlow'
                            : 'bg-[#262D37] border-[#343D4B] text-slate-200 hover:border-slate-500'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className={`w-full py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
              evalReport.allPassed
                ? 'bg-[#14B8A6] hover:bg-[#19cbb6] text-[#0f172a] shadow-tealGlow'
                : 'bg-[#FF6B2B] hover:bg-[#ff7d45] text-white'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>
              {evalReport.allPassed
                ? secondsLeft > 0
                  ? 'Lock Speed Bonus & Claim XP'
                  : 'Complete Challenge'
                : 'Verify Attributes'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
