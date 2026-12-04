import React, { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, Sliders, XCircle } from 'lucide-react';
import SandboxFrame from '../SandboxFrame';
import soundEngine from '../../utils/soundEngine';

function applySliderToCss(cssText, slider, numericValue) {
  const formatted = `${slider.valuePrefix || ''}${numericValue}${slider.unit || ''}${
    slider.valueSuffix || ''
  }`;
  const escapedSelector = slider.selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const escapedProp = slider.prop.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const blockRegex = new RegExp(`(${escapedSelector}\\s*\\{)([\\s\\S]*?)(\\})`, 'm');
  const match = cssText.match(blockRegex);

  if (!match) {
    return `${cssText}\n${slider.selector} {\n  ${slider.prop}: ${formatted};\n}`;
  }

  const propRegex = new RegExp(`(${escapedProp}\\s*:\\s*)([^;]+)(;)`, 'i');
  const body = match[2];
  const updatedBody = propRegex.test(body)
    ? body.replace(propRegex, `$1${formatted}$3`)
    : `${body.trimEnd()}\n  ${slider.prop}: ${formatted};\n`;

  return cssText.replace(blockRegex, `$1${updatedBody}$3`);
}

export default function TargetMatchMode({ challenge, onSolve, onFailAttempt, onSnapshotChange }) {
  const isJsChallenge = Boolean(
    challenge.language === 'JavaScript' || challenge.starterJs !== undefined
  );
  const [html, setHtml] = useState(challenge.starterHtml);
  const [css, setCss] = useState(challenge.starterCss);
  const [js, setJs] = useState(challenge.starterJs || '');
  const [activeTab, setActiveTab] = useState(
    isJsChallenge ? 'js' : challenge.language === 'HTML5' ? 'html' : 'css'
  );
  const [sliderValues, setSliderValues] = useState(() => {
    const initial = {};
    (challenge.sliders || []).forEach((s) => {
      initial[s.id] = s.defaultValue;
    });
    return initial;
  });
  const [evalReport, setEvalReport] = useState({
    allPassed: false,
    passedCount: 0,
    totalCount: challenge.validationRules.length,
    results: [],
  });

  const handleEvaluate = (report) => {
    setEvalReport(report);
    onSnapshotChange?.({ evalReport: report, html, css, js });
  };

  const handleSliderChange = (slider, rawVal) => {
    const num = Number(rawVal);
    setSliderValues((prev) => ({ ...prev, [slider.id]: num }));
    setCss((prevCss) => applySliderToCss(prevCss, slider, num));
  };

  const handleReset = () => {
    soundEngine.playClick();
    setHtml(challenge.starterHtml);
    setCss(challenge.starterCss);
    setJs(challenge.starterJs || '');
    const resetSliders = {};
    (challenge.sliders || []).forEach((s) => {
      resetSliders[s.id] = s.defaultValue;
    });
    setSliderValues(resetSliders);
  };

  const handleVerifySubmit = () => {
    if (evalReport.allPassed) {
      onSolve({ mode: 'target-match', speedBonus: false });
    } else {
      soundEngine.playError();
      onFailAttempt?.(evalReport, html, css);
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        handleVerifySubmit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="space-y-5">
      {/* Side-by-Side Target vs Live Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#14B8A6] font-semibold uppercase tracking-wider">
              Target Output
            </span>
            <span className="text-slate-400">Match this layout</span>
          </div>
          <SandboxFrame
            html={challenge.targetHtml}
            css={challenge.targetCss}
            js={challenge.targetJs || ''}
            title="Target Preview"
            heightClass="h-52"
          />
        </div>

        <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#FF6B2B] font-semibold uppercase tracking-wider">
              Live Sandbox
            </span>
            <span className="text-slate-300">
              {evalReport.passedCount}/{evalReport.totalCount} checks passed
            </span>
          </div>
          <SandboxFrame
            html={html}
            css={css}
            js={js}
            enableJs={isJsChallenge}
            validationRules={challenge.validationRules}
            onEvaluate={handleEvaluate}
            title="Student Live Sandbox"
            heightClass="h-52"
          />
        </div>
      </div>

      {/* Interactive Property Sliders (when available) */}
      {challenge.sliders && challenge.sliders.length > 0 && (
        <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-[#FF6B2B] uppercase tracking-wider">
            <Sliders className="w-3.5 h-3.5" />
            <span>Live Property Sliders (Synced to CSS)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {challenge.sliders.map((slider) => (
              <div key={slider.id} className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">{slider.label}</span>
                  <span className="text-[#14B8A6] font-bold">
                    {sliderValues[slider.id]}
                    {slider.unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={sliderValues[slider.id]}
                  onChange={(e) => handleSliderChange(slider, e.target.value)}
                  className="w-full accent-[#FF6B2B] cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Editor + Rule Checkmarks */}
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
              {isJsChallenge && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveTab('js');
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-colors ${
                    activeTab === 'js'
                      ? 'bg-amber-400 text-[#0f172a]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  script.js
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <textarea
            value={activeTab === 'html' ? html : activeTab === 'css' ? css : js}
            onChange={(e) => {
              if (activeTab === 'html') setHtml(e.target.value);
              else if (activeTab === 'css') setCss(e.target.value);
              else setJs(e.target.value);
            }}
            spellCheck={false}
            rows={10}
            className="code-editor w-full p-4 bg-[#1E232A] text-slate-100 text-xs sm:text-sm leading-relaxed focus:outline-none resize-y"
          />
        </div>

        {/* Live Computed Checks */}
        <div className="lg:col-span-5 rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Computed-Style Assertions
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
            onClick={handleVerifySubmit}
            className={`w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
              evalReport.allPassed
                ? 'bg-[#14B8A6] hover:bg-[#19cbb6] text-[#0f172a] shadow-tealGlow'
                : 'bg-[#FF6B2B] hover:bg-[#ff7d45] text-white'
            }`}
          >
            {evalReport.allPassed ? 'Claim XP & Complete' : 'Verify Solution'}
          </button>
        </div>
      </div>
    </div>
  );
}
