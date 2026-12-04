import React, { useEffect, useState } from 'react';
import { Bug, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import SandboxFrame from '../SandboxFrame';
import soundEngine from '../../utils/soundEngine';

export default function BugHunterMode({ challenge, onSolve, onFailAttempt, onSnapshotChange }) {
  const [html, setHtml] = useState(challenge.starterHtml);
  const [css, setCss] = useState(challenge.starterCss);
  const [activeTab, setActiveTab] = useState(
    challenge.moduleId === 'module-1' || challenge.moduleId === 'module-2' ? 'html' : 'css'
  );
  const [evalReport, setEvalReport] = useState({
    allPassed: false,
    passedCount: 0,
    totalCount: challenge.validationRules.length,
    results: [],
  });

  const handleEvaluate = (report) => {
    setEvalReport(report);
    onSnapshotChange?.({ evalReport: report, html, css });
  };

  const handleReset = () => {
    soundEngine.playClick();
    setHtml(challenge.starterHtml);
    setCss(challenge.starterCss);
  };

  const handleCheck = () => {
    if (evalReport.allPassed) {
      onSolve({ mode: 'bug-hunter', speedBonus: false });
    } else {
      soundEngine.playError();
      onFailAttempt?.(evalReport, html, css);
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        handleCheck();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="space-y-5">
      {/* Bug Diagnostic Prompt */}
      <div className="rounded-2xl bg-[#FF6B2B]/10 border border-[#FF6B2B]/35 p-4 flex items-start gap-3">
        <div className="p-2 rounded-xl bg-[#FF6B2B]/20 text-[#FF6B2B] shrink-0">
          <Bug className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-[#FF6B2B] font-bold">
            Why Is This Broken?
          </p>
          <p className="text-sm text-slate-100 mt-1 leading-relaxed">
            {challenge.bugPrompt || challenge.microConcept.silentBugWarning}
          </p>
        </div>
      </div>

      {/* Live Preview + Expected Behavior */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#FF6B2B] font-semibold uppercase tracking-wider">
              Live Buggy / Fixed Sandbox
            </span>
            <span className="text-slate-300">
              {evalReport.passedCount}/{evalReport.totalCount} fixed
            </span>
          </div>
          <SandboxFrame
            html={html}
            css={css}
            validationRules={challenge.validationRules}
            onEvaluate={handleEvaluate}
            title="Bug Hunter Sandbox"
            heightClass="h-52"
          />
        </div>

        <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#14B8A6] font-semibold uppercase tracking-wider">
              Target Fixed Reference
            </span>
            <span className="text-slate-400">Expected state</span>
          </div>
          <SandboxFrame
            html={challenge.targetHtml}
            css={challenge.targetCss}
            title="Bug Hunter Target"
            heightClass="h-52"
          />
        </div>
      </div>

      {/* Code Editor + Diagnostics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 rounded-2xl bg-[#262D37] border border-[#343D4B] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#343D4B] bg-[#1E232A]/60">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveTab('html');
                }}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-colors ${
                  activeTab === 'html'
                    ? 'bg-[#FF6B2B] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                index.html
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveTab('css');
                }}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-colors ${
                  activeTab === 'css'
                    ? 'bg-[#14B8A6] text-[#0f172a]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                styles.css
              </button>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Bug</span>
            </button>
          </div>

          <textarea
            value={activeTab === 'html' ? html : css}
            onChange={(e) =>
              activeTab === 'html' ? setHtml(e.target.value) : setCss(e.target.value)
            }
            spellCheck={false}
            rows={11}
            className="code-editor w-full p-4 bg-[#1E232A] text-slate-100 text-xs sm:text-sm leading-relaxed focus:outline-none resize-y"
          />
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Bug Diagnostics
            </h3>
            <ul className="space-y-2">
              {evalReport.results.map((r) => (
                <li
                  key={r.id}
                  className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs ${
                    r.passed
                      ? 'bg-[#14B8A6]/10 border-[#14B8A6]/30 text-teal-100'
                      : 'bg-red-500/5 border-red-500/25 text-slate-200'
                  }`}
                >
                  {r.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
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
            {evalReport.allPassed ? 'Bug Squashed! Claim XP' : 'Run Bug Check'}
          </button>
        </div>
      </div>
    </div>
  );
}
