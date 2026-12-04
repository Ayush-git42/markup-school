import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { GRID_ROVER_LEVELS } from '../../data/arcadeGamesData';
import { rectOverlapMetrics, rectsCollide } from './arcadeUtils';
import soundEngine from '../../utils/soundEngine';

function buildGridRoverSrcDoc(level, studentCss) {
  const lockedCss = level.lockedCss || '';
  const targetCss = level.targetCss || '';

  const coreBoardCss = `${lockedCss}\n${targetCss}`
    .replaceAll('#rover-board', '#core-board')
    .replace(/<\/style/gi, '');
  const hazardBoardCss = `${lockedCss}\n${targetCss}`
    .replaceAll('#rover-board', '#hazard-board')
    .replace(/<\/style/gi, '');
  const studentBoardCss = `${lockedCss}\n${studentCss || ''}`.replace(/<\/style/gi, '');

  const hazardsHtml = (level.hazards || [])
    .map(
      (h) =>
        `<div class="hazard" style="${h.css}" data-hazard-id="${h.id}">
          <span class="hazard-x">✕</span>
          <span>${h.label}</span>
        </div>`
    )
    .join('');

  const coresHtml = (level.rovers || [])
    .map(
      (r) =>
        `<div class="core ${r.className}" data-core-class="${r.className}" data-core-id="${r.id}">
          <span class="core-glow"></span>
          <span>CORE</span>
        </div>`
    )
    .join('');

  const roversHtml = (level.rovers || [])
    .map(
      (r) =>
        `<div class="rover-unit ${r.className}" data-rover-class="${r.className}" data-rover-id="${r.id}">
          <span class="rover-wheels"></span>
          <span class="rover-name">${r.label}</span>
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
    background: #14181f;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    overflow: hidden;
  }
  .stage {
    position: relative;
    width: 100%;
    height: 100%;
    background-image:
      linear-gradient(to right, rgba(52, 61, 75, 0.28) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(52, 61, 75, 0.28) 1px, transparent 1px);
    background-size: 25% 25%;
  }
  #hazard-board, #core-board, #rover-board {
    position: absolute;
    inset: 14px;
  }
  #hazard-board { z-index: 1; pointer-events: none; }
  #core-board { z-index: 2; pointer-events: none; }
  #rover-board { z-index: 3; }

  .hazard {
    border-radius: 10px;
    border: 2px solid rgba(239, 68, 68, 0.65);
    background: rgba(239, 68, 68, 0.14);
    color: #fca5a5;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.06em;
    min-height: 36px;
  }
  .hazard-x { font-size: 13px; color: #ef4444; line-height: 1; margin-bottom: 2px; }

  .core {
    border-radius: 12px;
    border: 2px dashed rgba(20, 184, 166, 0.78);
    background: rgba(20, 184, 166, 0.10);
    color: #5eead4;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.08em;
    min-height: 36px;
  }
  .core.charged {
    border-style: solid;
    border-color: #14b8a6;
    background: rgba(20, 184, 166, 0.26);
    box-shadow: 0 0 18px rgba(20, 184, 166, 0.45);
  }
  .core-glow {
    width: 12px;
    height: 12px;
    border-radius: 999px;
    border: 2px solid #14b8a6;
    margin-bottom: 3px;
  }

  .rover-unit {
    border-radius: 12px;
    border: 2px solid #fdba74;
    background: linear-gradient(135deg, rgba(255, 107, 43, 0.92), rgba(234, 88, 12, 0.9));
    color: #ffffff;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.06em;
    box-shadow: 0 8px 20px rgba(255, 107, 43, 0.35);
    min-height: 36px;
    opacity: 0.9;
  }
  .rover-unit.danger {
    border-color: #f87171;
    background: linear-gradient(135deg, rgba(239, 68, 68, 0.92), rgba(185, 28, 28, 0.92));
    box-shadow: 0 0 18px rgba(239, 68, 68, 0.55);
  }
  .rover-wheels {
    width: 20px;
    height: 4px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.8);
    margin-bottom: 4px;
  }

  ${hazardBoardCss}
  ${coreBoardCss}
  ${studentBoardCss}
</style>
</head>
<body>
  <div class="stage">
    <div id="hazard-board">${hazardsHtml}</div>
    <div id="core-board">${coresHtml}</div>
    <div id="rover-board">${roversHtml}</div>
  </div>
</body>
</html>`;
}

export default function GridRoverGame({ completedIds = [], onLevelComplete }) {
  const [levelIdx, setLevelIdx] = useState(0);
  const level = GRID_ROVER_LEVELS[levelIdx];
  const [cssCode, setCssCode] = useState(level.starterCss);
  const [showHint, setShowHint] = useState(false);
  const [status, setStatus] = useState({
    chargedCount: 0,
    totalCount: level.rovers.length,
    hitHazard: false,
    allSolved: false,
  });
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

  const srcDoc = useMemo(() => buildGridRoverSrcDoc(level, cssCode), [level, cssCode]);

  const evaluateBoard = () => {
    const doc = iframeRef.current?.contentDocument;
    if (!doc) return;

    const rovers = Array.from(doc.querySelectorAll('#rover-board .rover-unit'));
    const cores = Array.from(doc.querySelectorAll('#core-board .core'));
    const hazards = Array.from(doc.querySelectorAll('#hazard-board .hazard'));

    let anyHazard = false;
    const claimedCores = new Set();
    let chargedCount = 0;

    rovers.forEach((rover) => {
      const rRect = rover.getBoundingClientRect();
      let touchesHazard = false;
      for (const h of hazards) {
        if (rectsCollide(rRect, h.getBoundingClientRect(), 4)) {
          touchesHazard = true;
          anyHazard = true;
          break;
        }
      }
      rover.classList.toggle('danger', touchesHazard);

      const rClass = rover.getAttribute('data-rover-class');
      for (const core of cores) {
        const cId = core.getAttribute('data-core-id');
        if (claimedCores.has(cId)) continue;
        if (core.getAttribute('data-core-class') !== rClass) continue;

        const m = rectOverlapMetrics(rRect, core.getBoundingClientRect());
        if (m.ratioToTarget >= 0.72 && m.centerDist <= 14 && m.sizeDelta <= 14) {
          claimedCores.add(cId);
          chargedCount += 1;
          break;
        }
      }
    });

    cores.forEach((core) => {
      core.classList.toggle('charged', claimedCores.has(core.getAttribute('data-core-id')));
    });

    setStatus({
      chargedCount,
      totalCount: cores.length,
      hitHazard: anyHazard,
      allSolved: !anyHazard && cores.length > 0 && chargedCount === cores.length,
    });
  };

  useEffect(() => {
    const t = setTimeout(evaluateBoard, 60);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [srcDoc]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        handleClaim();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleClaim = async () => {
    if (isClaimed || savingXp) return;
    if (!status.allSolved) {
      soundEngine.playError();
      return;
    }

    setSavingXp(true);
    soundEngine.playSuccess();
    confetti({ particleCount: 55, spread: 65, origin: { y: 0.68 } });
    setClaimedIds((prev) => new Set(prev).add(level.id));

    if (onLevelComplete) {
      try {
        const res = await onLevelComplete({
          id: level.id,
          title: `Grid Rover Lv.${level.level}: ${level.title}`,
          property: level.property,
          mode: 'arcade-grid',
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

  return (
    <div className="space-y-5">
      {/* Header & Level Pills */}
      <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#14B8A6]/15 border border-[#14B8A6]/40 text-[#14B8A6]">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-extrabold text-white">Grid Rover</h2>
              <span className="px-2 py-0.5 rounded-full bg-[#1E232A] border border-[#343D4B] text-[10px] font-mono text-[#14B8A6]">
                LEVEL {level.level} / {GRID_ROVER_LEVELS.length}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Drive rovers onto dashed teal Energy Cores while avoiding red plasma Hazards.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {GRID_ROVER_LEVELS.map((lv, idx) => {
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
                    ? 'bg-[#14B8A6] border-[#14B8A6] text-[#0f172a] scale-105'
                    : done
                    ? 'bg-[#14B8A6]/15 border-[#14B8A6]/50 text-[#14B8A6]'
                    : 'bg-[#1E232A] border-[#343D4B] text-slate-400 hover:text-white'
                }`}
              >
                {lv.level}
              </button>
            );
          })}
        </div>
      </div>

      {/* Split Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-5 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#14B8A6] font-bold">
                Sector {level.level}: {level.title}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[#14B8A6]">
                <Zap className="w-3.5 h-3.5 text-[#FF6B2B]" />+{level.xpReward} XP
              </span>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed">{level.brief}</p>

            {level.lockedCss && (
              <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] px-3 py-2 text-[11px] font-mono text-slate-400">
                <span className="text-slate-500">/* Active Grid Context */</span>
                <div className="text-slate-300 mt-0.5 break-words">{level.lockedCss}</div>
              </div>
            )}

            {showHint && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl bg-[#1E232A] border border-amber-400/40 p-3 text-xs text-amber-200 font-mono leading-relaxed"
              >
                Hint: {level.hint}
              </motion.div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>GRID CSS EDITOR</span>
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
                rows={8}
                className="w-full rounded-xl bg-[#181c22] border border-[#343D4B] focus:border-[#14B8A6] focus:outline-none p-3.5 font-mono text-xs sm:text-sm text-[#e2e8f0] leading-relaxed resize-none"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            {status.hitHazard && (
              <div className="rounded-xl bg-red-500/15 border border-red-500/50 px-3 py-2 text-xs font-mono text-red-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Rover collided with a Hazard tile! Reposition grid coordinates.</span>
              </div>
            )}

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
                onClick={handleClaim}
                disabled={!status.allSolved || savingXp || isClaimed}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                  isClaimed
                    ? 'bg-[#14B8A6]/20 border border-[#14B8A6]/50 text-[#14B8A6] cursor-not-allowed pointer-events-none'
                    : status.allSolved && !savingXp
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
                    : status.allSolved
                    ? `Charge Cores (+${level.xpReward} XP)`
                    : `Dock Cores (${status.chargedCount}/${status.totalCount})`}
                </span>
              </button>

              {levelIdx + 1 < GRID_ROVER_LEVELS.length && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setLevelIdx((i) => i + 1);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#1E232A] border border-[#343D4B] hover:border-[#14B8A6] text-xs font-semibold text-white transition-colors"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#14B8A6]" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Planetary Grid Surface */}
        <div className="lg:col-span-7 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  status.hitHazard
                    ? 'bg-red-500 animate-ping'
                    : status.allSolved
                    ? 'bg-[#14B8A6] animate-pulse'
                    : 'bg-[#FF6B2B]'
                }`}
              />
              <span className="text-xs font-mono font-bold text-white">
                SURFACE GRID · {status.chargedCount}/{status.totalCount} CORES CHARGED
              </span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              {level.property}
            </span>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#343D4B] bg-[#14181f] h-[310px]">
            <iframe
              ref={iframeRef}
              title={`Grid Rover Level ${level.level}`}
              srcDoc={srcDoc}
              sandbox="allow-same-origin"
              onLoad={() => requestAnimationFrame(evaluateBoard)}
              className="w-full h-full border-0"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
            <span>Supports repeat(), fr, span, line numbers & grid-area</span>
            <span>Avoid all red ✕ hazard tiles</span>
          </div>
        </div>
      </div>
    </div>
  );
}
