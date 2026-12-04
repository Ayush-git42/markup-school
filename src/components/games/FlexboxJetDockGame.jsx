import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  PlaneTakeoff,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { FLEXBOX_JET_DOCK_LEVELS } from '../../data/arcadeGamesData';
import { rectOverlapMetrics } from './arcadeUtils';
import soundEngine from '../../utils/soundEngine';

function buildFlexDockSrcDoc(level, studentCss) {
  const targetCssForPads = (level.targetCss || '')
    .replaceAll('#dock-bay', '#pad-bay')
    .replace(/\.drone-/g, '#pad-bay .drone-');

  const safeStudentCss = (studentCss || '').replace(/<\/style/gi, '');

  const padsHtml = level.pads
    .map(
      (pad) =>
        `<div class="pad pad-tone-${pad.tone} ${pad.extraClass || ''}" data-match="${pad.match}" data-pad-id="${pad.id}">
          <span class="pad-ring"></span>
          <span class="pad-label">${pad.label}</span>
        </div>`
    )
    .join('');

  const dronesHtml = level.drones
    .map(
      (drone) =>
        `<div class="drone drone-tone-${drone.tone} ${drone.extraClass || ''}" data-match="${drone.match}" data-drone-id="${drone.id}">
          <span class="drone-thruster"></span>
          <span class="drone-label">${drone.label}</span>
        </div>`
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    background: #13171d;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    overflow: hidden;
  }
  .stage {
    position: relative;
    width: 100%;
    height: 100%;
    background-image:
      linear-gradient(to right, rgba(52, 61, 75, 0.25) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(52, 61, 75, 0.25) 1px, transparent 1px);
    background-size: 28px 28px;
  }
  #pad-bay, #dock-bay {
    position: absolute;
    inset: 16px;
    margin: 0 auto;
  }
  #pad-bay {
    pointer-events: none;
    z-index: 1;
  }
  #dock-bay {
    z-index: 2;
  }
  .pad, .drone {
    width: 58px;
    height: 58px;
    flex-shrink: 0;
    border-radius: 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
    transition: transform 0.22s ease, box-shadow 0.22s ease;
  }
  .pad {
    border: 2px dashed rgba(20, 184, 166, 0.65);
    background: rgba(20, 184, 166, 0.08);
    color: #5eead4;
  }
  .pad.pad-tone-orange { border-color: rgba(255, 107, 43, 0.65); background: rgba(255, 107, 43, 0.07); }
  .pad.pad-tone-sky { border-color: rgba(56, 189, 248, 0.65); background: rgba(56, 189, 248, 0.07); }
  .pad.pad-tone-amber { border-color: rgba(251, 191, 36, 0.65); background: rgba(251, 191, 36, 0.07); }
  .pad.docked {
    border-style: solid;
    border-color: #14b8a6;
    background: rgba(20, 184, 166, 0.22);
    box-shadow: 0 0 18px rgba(20, 184, 166, 0.45);
  }
  .pad-label {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.06em;
    opacity: 0.9;
  }
  .drone {
    background: linear-gradient(135deg, #ff6b2b, #ea580c);
    border: 2px solid #fdba74;
    color: #ffffff;
    box-shadow: 0 8px 20px rgba(255, 107, 43, 0.35);
    opacity: 0.92;
  }
  .drone.drone-tone-amber {
    background: linear-gradient(135deg, #f59e0b, #d97706);
    border-color: #fde68a;
    box-shadow: 0 8px 20px rgba(245, 158, 11, 0.32);
  }
  .drone.drone-tone-sky {
    background: linear-gradient(135deg, #0ea5e9, #0284c7);
    border-color: #bae6fd;
    box-shadow: 0 8px 20px rgba(14, 165, 233, 0.32);
  }
  .drone-thruster {
    width: 14px;
    height: 4px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.75);
    margin-bottom: 4px;
  }
  .drone-label {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.05em;
  }
  ${targetCssForPads}
  ${safeStudentCss}
</style>
</head>
<body>
  <div class="stage">
    <div id="pad-bay">${padsHtml}</div>
    <div id="dock-bay">${dronesHtml}</div>
  </div>
</body>
</html>`;
}

export default function FlexboxJetDockGame({ completedIds = [], onLevelComplete }) {
  const [levelIdx, setLevelIdx] = useState(0);
  const level = FLEXBOX_JET_DOCK_LEVELS[levelIdx];
  const [cssCode, setCssCode] = useState(level.starterCss);
  const [showHint, setShowHint] = useState(false);
  const [dockStatus, setDockStatus] = useState({ dockedCount: 0, totalCount: level.pads.length, allDocked: false });
  const [claimedIds, setClaimedIds] = useState(() => new Set());
  const [savingXp, setSavingXp] = useState(false);
  const [xpBanner, setXpBanner] = useState(null);
  const iframeRef = useRef(null);

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);
  const isCompleted = completedSet.has(level.id);
  const isClaimed = isCompleted || claimedIds.has(level.id);

  useEffect(() => {
    setCssCode(level.starterCss);
    setShowHint(false);
    setXpBanner(null);
  }, [level]);

  const srcDoc = useMemo(() => buildFlexDockSrcDoc(level, cssCode), [level, cssCode]);

  const evaluateDock = () => {
    const iframe = iframeRef.current;
    const doc = iframe?.contentDocument;
    if (!doc) return;

    const drones = Array.from(doc.querySelectorAll('#dock-bay .drone'));
    const pads = Array.from(doc.querySelectorAll('#pad-bay .pad'));
    const claimedPads = new Set();
    let dockedCount = 0;

    for (const drone of drones) {
      const dRect = drone.getBoundingClientRect();
      const dMatch = drone.getAttribute('data-match');
      let bestPad = null;

      for (const pad of pads) {
        const pId = pad.getAttribute('data-pad-id');
        if (claimedPads.has(pId)) continue;
        if (pad.getAttribute('data-match') !== dMatch) continue;

        const pRect = pad.getBoundingClientRect();
        const metrics = rectOverlapMetrics(dRect, pRect);
        if (metrics.ratioToTarget >= 0.72 && metrics.centerDist <= 14) {
          bestPad = pad;
          break;
        }
      }

      if (bestPad) {
        claimedPads.add(bestPad.getAttribute('data-pad-id'));
        dockedCount += 1;
      }
    }

    pads.forEach((pad) => {
      const isHit = claimedPads.has(pad.getAttribute('data-pad-id'));
      pad.classList.toggle('docked', isHit);
    });

    const allDocked = pads.length > 0 && dockedCount === pads.length;
    setDockStatus({ dockedCount, totalCount: pads.length, allDocked });
  };

  useEffect(() => {
    const t = setTimeout(evaluateDock, 60);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [srcDoc]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        handleVerifyAndClaim();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleVerifyAndClaim = async () => {
    if (isClaimed || savingXp) return;
    if (!dockStatus.allDocked) {
      soundEngine.playError();
      return;
    }

    setSavingXp(true);
    soundEngine.playSuccess();
    confetti({ particleCount: 55, spread: 62, origin: { y: 0.68 } });
    setClaimedIds((prev) => new Set(prev).add(level.id));

    if (onLevelComplete) {
      try {
        const res = await onLevelComplete({
          id: level.id,
          title: `Flexbox Jet-Dock Lv.${level.level}: ${level.title}`,
          property: level.property,
          mode: 'arcade-flex',
          xpReward: level.xpReward,
        });
        if (res?.alreadyClaimed) {
          setXpBanner('Already claimed (+0 XP Replay)');
        } else if (res?.earnedXp > 0) {
          setXpBanner(`+${res.earnedXp} XP Earned!`);
        }
      } finally {
        setSavingXp(false);
      }
    } else {
      setSavingXp(false);
    }
  };

  const handleNextLevel = () => {
    soundEngine.playClick();
    if (levelIdx + 1 < FLEXBOX_JET_DOCK_LEVELS.length) {
      setLevelIdx((i) => i + 1);
    }
  };

  return (
    <div className="space-y-5">
      {/* Level Selector Strip */}
      <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#FF6B2B]/15 border border-[#FF6B2B]/40 text-[#FF6B2B]">
            <PlaneTakeoff className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-extrabold text-white">
                Flexbox Jet-Dock
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-[#1E232A] border border-[#343D4B] text-[10px] font-mono text-[#14B8A6]">
                LEVEL {level.level} / {FLEXBOX_JET_DOCK_LEVELS.length}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Write real CSS Flexbox layout rules so every orange drone docks onto its target pad.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {FLEXBOX_JET_DOCK_LEVELS.map((lv, idx) => {
            const done = completedSet.has(lv.id);
            const active = idx === levelIdx;
            return (
              <button
                key={lv.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setLevelIdx(idx);
                }}
                className={`w-8 h-8 rounded-lg font-mono text-xs font-bold transition-all border ${
                  active
                    ? 'bg-[#FF6B2B] border-[#FF6B2B] text-white shadow-orangeGlow scale-105'
                    : done
                    ? 'bg-[#14B8A6]/15 border-[#14B8A6]/50 text-[#14B8A6]'
                    : 'bg-[#1E232A] border-[#343D4B] text-slate-400 hover:text-white'
                }`}
                title={`Level ${lv.level}: ${lv.title}`}
              >
                {lv.level}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Brief + Live CSS Editor */}
        <div className="lg:col-span-5 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#FF6B2B] font-bold">
                Mission {level.level}: {level.title}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[#14B8A6]">
                <Zap className="w-3.5 h-3.5 text-[#FF6B2B]" />+{level.xpReward} XP
              </span>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed">{level.brief}</p>

            {showHint && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl bg-[#1E232A] border border-amber-400/40 p-3 text-xs text-amber-200 font-mono leading-relaxed"
              >
                Hint: {level.hint}
              </motion.div>
            )}

            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>CSS EDITOR (live auto-sync)</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setShowHint((h) => !h);
                    }}
                    className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setCssCode(level.starterCss);
                    }}
                    className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              <textarea
                value={cssCode}
                onChange={(e) => setCssCode(e.target.value)}
                spellCheck={false}
                rows={9}
                className="w-full rounded-xl bg-[#181c22] border border-[#343D4B] focus:border-[#FF6B2B] focus:outline-none p-3.5 font-mono text-xs sm:text-sm text-[#e2e8f0] leading-relaxed resize-none"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            {xpBanner && (
              <div className="rounded-xl bg-[#14B8A6]/15 border border-[#14B8A6] px-3.5 py-2 text-xs font-mono text-[#14B8A6] flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  {xpBanner}
                </span>
                <span className="text-slate-300">{level.solutionNote}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleVerifyAndClaim}
                disabled={!dockStatus.allDocked || savingXp || isClaimed}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                  isClaimed
                    ? 'bg-[#14B8A6]/20 border border-[#14B8A6]/50 text-[#14B8A6] cursor-not-allowed pointer-events-none'
                    : dockStatus.allDocked && !savingXp
                    ? 'bg-[#14B8A6] hover:bg-[#0d9488] text-[#0f172a] shadow-[0_0_22px_rgba(20,184,166,0.35)]'
                    : 'bg-[#1E232A] border border-[#343D4B] text-slate-500 cursor-not-allowed pointer-events-none'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {isClaimed
                    ? '✓ Docked & Claimed (+0 XP Replay)'
                    : savingXp
                    ? 'Claiming XP...'
                    : dockStatus.allDocked
                    ? `Complete Dock (+${level.xpReward} XP)`
                    : `Align Drones (${dockStatus.dockedCount}/${dockStatus.totalCount})`}
                </span>
              </button>

              {levelIdx + 1 < FLEXBOX_JET_DOCK_LEVELS.length && (
                <button
                  type="button"
                  onClick={handleNextLevel}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#1E232A] border border-[#343D4B] hover:border-[#FF6B2B] text-xs font-semibold text-white transition-colors"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF6B2B]" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Live Flight Bay Sandbox */}
        <div className="lg:col-span-7 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  dockStatus.allDocked ? 'bg-[#14B8A6] animate-pulse' : 'bg-[#FF6B2B]'
                }`}
              />
              <span className="text-xs font-mono font-bold text-white">
                FLIGHT BAY RADAR · {dockStatus.dockedCount}/{dockStatus.totalCount} LOCKED
              </span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              Match drone badge to dashed pad
            </span>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#343D4B] bg-[#13171d] h-[290px]">
            <iframe
              ref={iframeRef}
              title={`Flexbox Jet-Dock Level ${level.level}`}
              srcDoc={srcDoc}
              sandbox="allow-same-origin"
              onLoad={() => requestAnimationFrame(evaluateDock)}
              className="w-full h-full border-0"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
            <span>Target Property: <code className="text-[#14B8A6]">{level.property}</code></span>
            <span>Any valid CSS layout reaching the dashed pads passes.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
