import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Crosshair,
  Lightbulb,
  Sparkles,
  Zap,
} from 'lucide-react';
import { SELECTOR_SNIPER_LEVELS } from '../../data/arcadeGamesData';
import soundEngine from '../../utils/soundEngine';

function buildDomElementFromTree(doc, node) {
  const el = doc.createElement(node.tag);
  el.setAttribute('data-node-id', node.id);
  if (node.className) {
    el.setAttribute('class', node.className);
  }
  if (node.attrs) {
    Object.entries(node.attrs).forEach(([k, v]) => {
      el.setAttribute(k, v);
    });
  }
  if (Array.isArray(node.children)) {
    node.children.forEach((child) => {
      el.appendChild(buildDomElementFromTree(doc, child));
    });
  }
  return el;
}

function collectTargetIds(nodes, acc = new Set()) {
  for (const node of nodes) {
    if (node.target) acc.add(node.id);
    if (Array.isArray(node.children)) collectTargetIds(node.children, acc);
  }
  return acc;
}

function evaluateCssSelector(nodes, rawSelector) {
  const trimmed = (rawSelector || '').trim();
  const expectedTargets = collectTargetIds(nodes);

  if (!trimmed) {
    return {
      validSyntax: true,
      matchedIds: new Set(),
      targetsHit: 0,
      targetsTotal: expectedTargets.size,
      decoysHit: 0,
      locked: false,
    };
  }

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString('<div id="sniper-root"></div>', 'text/html');
    const root = doc.getElementById('sniper-root');
    nodes.forEach((n) => root.appendChild(buildDomElementFromTree(doc, n)));

    const hits = Array.from(root.querySelectorAll(trimmed));
    const matchedIds = new Set(
      hits.map((el) => el.getAttribute('data-node-id')).filter(Boolean)
    );

    let targetsHit = 0;
    let decoysHit = 0;
    matchedIds.forEach((id) => {
      if (expectedTargets.has(id)) targetsHit += 1;
      else decoysHit += 1;
    });

    const locked =
      expectedTargets.size > 0 &&
      targetsHit === expectedTargets.size &&
      decoysHit === 0;

    return {
      validSyntax: true,
      matchedIds,
      targetsHit,
      targetsTotal: expectedTargets.size,
      decoysHit,
      locked,
    };
  } catch {
    return {
      validSyntax: false,
      matchedIds: new Set(),
      targetsHit: 0,
      targetsTotal: expectedTargets.size,
      decoysHit: 0,
      locked: false,
    };
  }
}

function DomNodeCard({ node, depth = 0, matchedIds }) {
  const isMatched = matchedIds.has(node.id);
  const isTarget = node.target;
  const hitDecoy = isMatched && !isTarget;
  const hitTarget = isMatched && isTarget;

  return (
    <div className="space-y-1.5" style={{ paddingLeft: depth > 0 ? 18 : 0 }}>
      <motion.div
        animate={hitDecoy ? { x: [-3, 3, -2, 2, 0] } : {}}
        transition={{ duration: 0.25 }}
        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border font-mono text-xs transition-all ${
          hitTarget
            ? 'bg-[#14B8A6]/20 border-[#14B8A6] text-white shadow-[0_0_16px_rgba(20,184,166,0.28)]'
            : hitDecoy
            ? 'bg-red-500/20 border-red-500 text-red-200'
            : isTarget
            ? 'bg-[#1E232A] border-[#FF6B2B]/70 text-slate-100'
            : 'bg-[#181c22] border-[#343D4B] text-slate-400'
        }`}
      >
        <span className="truncate">{node.label}</span>

        <div className="flex items-center gap-1.5 shrink-0">
          {hitTarget && (
            <span className="px-2 py-0.5 rounded-full bg-[#14B8A6] text-[#0f172a] text-[10px] font-extrabold">
              LOCKED ✓
            </span>
          )}
          {hitDecoy && (
            <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-extrabold">
              DECOY HIT!
            </span>
          )}
          {!isMatched && isTarget && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FF6B2B]/20 border border-[#FF6B2B]/60 text-[#FF6B2B] text-[10px] font-bold animate-pulse">
              <Crosshair className="w-3 h-3" />
              TARGET
            </span>
          )}
        </div>
      </motion.div>

      {Array.isArray(node.children) &&
        node.children.map((child) => (
          <DomNodeCard
            key={child.id}
            node={child}
            depth={depth + 1}
            matchedIds={matchedIds}
          />
        ))}
    </div>
  );
}

export default function SelectorSniperGame({ completedIds = [], onLevelComplete }) {
  const [levelIdx, setLevelIdx] = useState(0);
  const level = SELECTOR_SNIPER_LEVELS[levelIdx];
  const [selectorInput, setSelectorInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [claimedIds, setClaimedIds] = useState(() => new Set());
  const [savingXp, setSavingXp] = useState(false);
  const [xpBanner, setXpBanner] = useState(null);

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);
  const isCompleted = completedSet.has(level.id);
  const isClaimed = isCompleted || claimedIds.has(level.id);

  useEffect(() => {
    setSelectorInput('');
    setShowHint(false);
    setXpBanner(null);
  }, [level]);

  const evalState = useMemo(
    () => evaluateCssSelector(level.nodes, selectorInput),
    [level.nodes, selectorInput]
  );

  const handleFire = async (e) => {
    if (e) e.preventDefault();
    if (isClaimed || savingXp) return;
    if (!evalState.locked) {
      soundEngine.playError();
      return;
    }

    setSavingXp(true);
    soundEngine.playSuccess();
    confetti({ particleCount: 55, spread: 60, origin: { y: 0.65 } });
    setClaimedIds((prev) => new Set(prev).add(level.id));

    if (onLevelComplete) {
      try {
        const res = await onLevelComplete({
          id: level.id,
          title: `Selector Sniper Lv.${level.level}: ${level.title}`,
          property: level.property,
          mode: 'arcade-sniper',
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
      {/* Level Selector Header */}
      <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-400/15 border border-amber-400/40 text-amber-300">
            <Crosshair className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-extrabold text-white">Selector Sniper</h2>
              <span className="px-2 py-0.5 rounded-full bg-[#1E232A] border border-[#343D4B] text-[10px] font-mono text-amber-300">
                LEVEL {level.level} / {SELECTOR_SNIPER_LEVELS.length}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Type a single surgical CSS selector that hits ONLY pulsing orange targets without hitting decoys.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {SELECTOR_SNIPER_LEVELS.map((lv, idx) => {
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
                    ? 'bg-amber-400 border-amber-400 text-[#0f172a] scale-105'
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

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Reticle Input & Mission Controls */}
        <form
          onSubmit={handleFire}
          className="lg:col-span-5 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 flex flex-col justify-between gap-4"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold">
                Target {level.level}: {level.title}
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
                className="rounded-xl bg-[#1E232A] border border-amber-400/40 p-3 text-xs text-amber-200 font-mono"
              >
                Hint: {level.hint}
              </motion.div>
            )}

            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>CSS SELECTOR INPUT</span>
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
              </div>

              <input
                type="text"
                value={selectorInput}
                onChange={(e) => setSelectorInput(e.target.value)}
                placeholder="Type CSS selector (e.g. nav > a)"
                spellCheck={false}
                autoComplete="off"
                className="w-full rounded-xl bg-[#181c22] border border-[#343D4B] focus:border-amber-400 focus:outline-none px-4 py-3 font-mono text-sm text-white placeholder:text-slate-600"
              />

              {/* Live telemetry */}
              <div className="grid grid-cols-2 gap-2 pt-1 text-xs font-mono">
                <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] px-3 py-2 flex items-center justify-between">
                  <span className="text-slate-400">Targets</span>
                  <span
                    className={
                      evalState.targetsHit === evalState.targetsTotal
                        ? 'text-[#14B8A6] font-bold'
                        : 'text-[#FF6B2B] font-bold'
                    }
                  >
                    {evalState.targetsHit}/{evalState.targetsTotal}
                  </span>
                </div>
                <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] px-3 py-2 flex items-center justify-between">
                  <span className="text-slate-400">Decoys</span>
                  <span
                    className={
                      evalState.decoysHit > 0 ? 'text-red-400 font-bold' : 'text-[#14B8A6] font-bold'
                    }
                  >
                    {evalState.decoysHit}
                  </span>
                </div>
              </div>

              {!evalState.validSyntax && selectorInput.trim().length > 0 && (
                <div className="flex items-center gap-2 text-xs font-mono text-amber-300 pt-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Keep typing — incomplete CSS selector syntax</span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2.5">
            {xpBanner && (
              <div className="rounded-xl bg-[#14B8A6]/15 border border-[#14B8A6] px-3.5 py-2 text-xs font-mono text-[#14B8A6] flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  {xpBanner}
                </span>
                <code className="text-slate-200">{level.sampleSolution}</code>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="submit"
                disabled={!evalState.locked || savingXp || isClaimed}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                  isClaimed
                    ? 'bg-[#14B8A6]/20 border border-[#14B8A6]/50 text-[#14B8A6] cursor-not-allowed pointer-events-none'
                    : evalState.locked && !savingXp
                    ? 'bg-[#14B8A6] hover:bg-[#0d9488] text-[#0f172a] shadow-[0_0_22px_rgba(20,184,166,0.35)]'
                    : 'bg-[#1E232A] border border-[#343D4B] text-slate-500 cursor-not-allowed pointer-events-none'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {isClaimed
                    ? '✓ Completed (+0 XP Replay)'
                    : savingXp
                    ? 'Claiming XP...'
                    : evalState.locked
                    ? `Fire & Claim (+${level.xpReward} XP)`
                    : 'Lock All Targets First'}
                </span>
              </button>

              {levelIdx + 1 < SELECTOR_SNIPER_LEVELS.length && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setLevelIdx((i) => i + 1);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#1E232A] border border-[#343D4B] hover:border-amber-400 text-xs font-semibold text-white transition-colors"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                </button>
              )}
            </div>
          </div>
        </form>

        {/* Right: Visual Live DOM Tree */}
        <div className="lg:col-span-7 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold text-white">
              LIVE DOM INSPECTOR · REAL querySelectorAll()
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              Pattern: <code className="text-amber-300">{level.property}</code>
            </span>
          </div>

          <div className="rounded-xl bg-[#14181f] border border-[#343D4B] p-4 space-y-2 overflow-y-auto max-h-[340px]">
            {level.nodes.map((node) => (
              <DomNodeCard key={node.id} node={node} matchedIds={evalState.matchedIds} />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
            <span>Orange TARGET badges = required hits</span>
            <span>Unmarked nodes = decoys (must stay 0 hits)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
