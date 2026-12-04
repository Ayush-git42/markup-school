import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Flame,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import MicroConceptCard from './modes/MicroConceptCard';
import TargetMatchMode from './modes/TargetMatchMode';
import BugHunterMode from './modes/BugHunterMode';
import SpeedRecallMode from './modes/SpeedRecallMode';
import ReverseGuessMode from './modes/ReverseGuessMode';
import AiCoachDrawer from './AiCoachDrawer';
import { useAuth } from '../context/AuthContext';
import { getNextChallenge } from '../data/curriculum';
import { getComboMultiplier, recordChallengeSolve } from '../utils/progressUpdater';
import soundEngine from '../utils/soundEngine';

const MODE_LABELS = {
  'target-match': 'Visual Target Match',
  'bug-hunter': 'Bug Hunter',
  'speed-recall': '30s Speed Recall',
  'reverse-guess': 'Reverse Visual Guess',
};

export default function ChallengeArena({
  challenge,
  initialStage = 'practice',
  backLabel = 'Back',
  comboCount,
  onIncrementCombo,
  onResetCombo,
  onSelectChallenge,
  onBack,
}) {
  const { user, userProfile } = useAuth();
  const [stage, setStage] = useState(initialStage); // 'concept' | 'practice'
  const [showConceptDrawer, setShowConceptDrawer] = useState(false);
  const [coachOpen, setCoachOpen] = useState(false);
  const [coachHighlight, setCoachHighlight] = useState(false);
  const [coachAutoSignal, setCoachAutoSignal] = useState(0);
  const [sandboxSnapshot, setSandboxSnapshot] = useState({
    html: challenge.starterHtml,
    css: challenge.starterCss,
    evalReport: null,
  });
  const [floatingXp, setFloatingXp] = useState(null);
  const [solveResult, setSolveResult] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const nextChallenge = challenge.isCustom ? null : getNextChallenge(challenge.id);
  const alreadyCompleted = Boolean(
    !challenge.isCustom && userProfile?.completedChallenges?.includes(challenge.id)
  );
  const activeMultiplier = getComboMultiplier(comboCount);

  const fireConfetti = (isBig) => {
    try {
      confetti({
        particleCount: isBig ? 110 : 65,
        spread: isBig ? 85 : 65,
        origin: { y: 0.65 },
        colors: ['#FF6B2B', '#14B8A6', '#F8FAFC', '#FBBF24'],
      });
    } catch {
      // Ignore confetti canvas errors in headless environments
    }
  };

  const handleSolve = async ({ speedBonus = false }) => {
    if (saving) return;
    setSaving(true);
    setSaveError('');
    setCoachHighlight(false);

    const nextCombo = comboCount + 1;
    onIncrementCombo();

    try {
      const outcome = await recordChallengeSolve({
        uid: user.uid,
        challenge,
        comboCount: nextCombo,
        speedBonus,
      });

      if (outcome.leveledUp) {
        soundEngine.playLevelUp();
      } else if (!outcome.alreadyClaimed && outcome.multiplier > 1) {
        soundEngine.playCombo(nextCombo);
      } else {
        soundEngine.playSuccess();
      }

      if (!outcome.alreadyClaimed) {
        fireConfetti(challenge.isBoss || outcome.leveledUp);
        setFloatingXp({ id: Date.now(), amount: outcome.earnedXp, multiplier: outcome.multiplier });
        setTimeout(() => {
          setFloatingXp(null);
        }, 2200);
      }
      setSolveResult(outcome);
    } catch (err) {
      setSaveError(err?.message || 'Could not save progress to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const handleFailAttempt = (evalReport, html, css) => {
    onResetCombo();
    setSandboxSnapshot({ evalReport, html, css });
    setCoachHighlight(true);
  };

  const handleOpenCoach = () => {
    soundEngine.playClick();
    setCoachHighlight(false);
    setCoachOpen((prev) => {
      const next = !prev;
      if (next) {
        setCoachAutoSignal((s) => s + 1);
      }
      return next;
    });
  };

  const renderModeEngine = () => {
    const props = {
      key: challenge.id,
      challenge,
      onSolve: handleSolve,
      onFailAttempt: handleFailAttempt,
      onSnapshotChange: setSandboxSnapshot,
    };

    switch (challenge.mode) {
      case 'target-match':
        return <TargetMatchMode {...props} />;
      case 'bug-hunter':
        return <BugHunterMode {...props} />;
      case 'speed-recall':
        return <SpeedRecallMode {...props} />;
      case 'reverse-guess':
        return <ReverseGuessMode {...props} />;
      default:
        return <TargetMatchMode {...props} />;
    }
  };

  return (
    <div className="relative max-w-6xl mx-auto px-6 py-7 space-y-6">
      {/* Floating +XP Burst Particle */}
      <AnimatePresence>
        {floatingXp && (
          <motion.div
            key={floatingXp.id}
            initial={{ opacity: 0, y: 24, scale: 0.85 }}
            animate={{ opacity: 1, y: -40, scale: 1.12 }}
            exit={{ opacity: 0, y: -90, scale: 0.9 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="fixed right-10 top-24 z-50 pointer-events-none px-4 py-2 rounded-2xl bg-[#14B8A6] text-[#0f172a] font-mono font-extrabold text-lg shadow-tealGlow flex items-center gap-2"
          >
            <Zap className="w-5 h-5" />
            <span>+{floatingXp.amount} XP</span>
            {floatingXp.multiplier > 1 && (
              <span className="px-2 py-0.5 rounded-lg bg-[#0f172a] text-[#FF6B2B] text-xs">
                {floatingXp.multiplier}x COMBO
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Arena Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onBack();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-medium text-slate-200 hover:border-slate-500 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{backLabel}</span>
          </button>

          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="text-[#14B8A6] uppercase">{challenge.moduleTitle}</span>
              <span className="text-slate-600">/</span>
              <span className="text-[#FF6B2B]">{MODE_LABELS[challenge.mode]}</span>
              {alreadyCompleted && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#14B8A6]/15 text-[#14B8A6]">
                  <CheckCircle2 className="w-3 h-3" />
                  Mastered
                </span>
              )}
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
              {challenge.title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Combo Multiplier Badge */}
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold ${
              activeMultiplier > 1
                ? 'bg-[#FF6B2B]/15 border-[#FF6B2B] text-[#FF6B2B] shadow-orangeGlow'
                : 'bg-[#262D37] border-[#343D4B] text-slate-400'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>{activeMultiplier}x Combo</span>
          </div>

          {stage === 'practice' && (
            <>
              <button
                type="button"
                onClick={handleOpenCoach}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-mono font-semibold transition-all ${
                  coachHighlight
                    ? 'bg-[#FF6B2B] border-[#FF6B2B] text-white shadow-orangeGlow animate-pulse'
                    : coachOpen
                      ? 'bg-[#FF6B2B]/20 border-[#FF6B2B] text-[#FF6B2B]'
                      : 'bg-[#262D37] border-[#FF6B2B]/50 text-[#FF6B2B] hover:bg-[#FF6B2B]/15'
                }`}
              >
                <Bot className="w-3.5 h-3.5" />
                <span>Why Did My CSS Break?</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowConceptDrawer((prev) => !prev);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-mono text-[#14B8A6] hover:border-[#14B8A6]/60 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{showConceptDrawer ? 'Hide Concept' : 'Micro-Concept'}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Stage 1: Micro-Concept Card OR Stage 2: Interactive Mode */}
      <AnimatePresence mode="wait">
        {stage === 'concept' ? (
          <motion.div
            key={`concept-${challenge.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="max-w-3xl mx-auto pt-2"
          >
            <MicroConceptCard
              challenge={challenge}
              onStartPractice={() => setStage('practice')}
            />
          </motion.div>
        ) : (
          <motion.div
            key={`practice-${challenge.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            <AiCoachDrawer
              isOpen={coachOpen}
              onClose={() => setCoachOpen(false)}
              challenge={challenge}
              snapshot={sandboxSnapshot}
              autoRequestSignal={coachAutoSignal}
            />

            {showConceptDrawer && (
              <MicroConceptCard challenge={challenge} compact={false} />
            )}

            {saveError && (
              <div className="rounded-xl bg-red-500/10 border border-red-500/35 px-4 py-3 text-xs text-red-300">
                {saveError}
              </div>
            )}

            {/* Victory Banner after solve */}
            {solveResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl bg-[#14B8A6]/15 border border-[#14B8A6] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-tealGlow"
              >
                <div className="flex items-center gap-4">
                  {/* 3D Spinning Arcade XP Coin */}
                  <div style={{ perspective: '600px' }} className="w-12 h-12 shrink-0 flex items-center justify-center">
                    <motion.div
                      animate={{ rotateY: [0, 360] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
                      style={{ transformStyle: 'preserve-3d' }}
                      className="relative w-12 h-12"
                    >
                      <div
                        className="absolute inset-0 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#0D9488] border-2 border-[#FF6B2B] flex flex-col items-center justify-center shadow-[0_0_16px_rgba(20,184,166,0.65)]"
                        style={{ backfaceVisibility: 'hidden' }}
                      >
                        <span className="font-mono text-[10px] font-black text-[#0f172a] leading-none">
                          +{solveResult.earnedXp}
                        </span>
                        <span className="font-mono text-[8px] font-extrabold text-[#0f172a]">
                          XP
                        </span>
                      </div>
                      <div
                        className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FF6B2B] to-[#EA580C] border-2 border-[#14B8A6] flex items-center justify-center shadow-[0_0_16px_rgba(255,107,43,0.65)]"
                        style={{
                          transform: 'rotateY(180deg)',
                          backfaceVisibility: 'hidden',
                        }}
                      >
                        <Trophy className="w-5 h-5 text-white" />
                      </div>
                    </motion.div>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-extrabold text-white">
                        {solveResult.leveledUp
                          ? `Level Up! Reached Level ${solveResult.newLevel}!`
                          : 'Challenge Verified!'}
                      </h2>
                      <span className="px-2 py-0.5 rounded-lg bg-[#0f172a] text-[#14B8A6] text-xs font-mono font-bold">
                        +{solveResult.earnedXp} XP
                      </span>
                    </div>
                    <p className="text-xs text-teal-100 mt-1">
                      {solveResult.alreadyClaimed
                        ? `Already mastered · Replay verified (+0 XP) · Total XP: ${solveResult.newXp}`
                        : `Mastered "${challenge.property}" · Streak: ${solveResult.newStreak} day(s)`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onBack();
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-semibold text-slate-200 hover:text-white"
                  >
                    Dashboard
                  </button>
                  {nextChallenge && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSolveResult(null);
                        setStage('concept');
                        setShowConceptDrawer(false);
                        setCoachOpen(false);
                        setCoachHighlight(false);
                        onSelectChallenge(nextChallenge);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white text-xs font-semibold shadow-orangeGlow"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Next: {nextChallenge.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {renderModeEngine()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
