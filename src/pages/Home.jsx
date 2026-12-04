import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  BellRing,
  Braces,
  Bug,
  CheckCircle2,
  Code2,
  Cpu,
  Crosshair,
  Flame,
  Gamepad2,
  Lock,
  Palette,
  PlaneTakeoff,
  Play,
  Sliders,
  Sparkles,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import CustomDrillModal from '../components/CustomDrillModal';
import CursorTrackingBot from '../components/CursorTrackingBot';
import TiltCard3D from '../components/TiltCard3D';
import { useAuth } from '../context/AuthContext';
import {
  FLEXBOX_JET_DOCK_LEVELS,
  GRID_ROVER_LEVELS,
  SELECTOR_SNIPER_LEVELS,
} from '../data/arcadeGamesData';
import { ALL_ARENA_CHALLENGES, ALL_TRACK_LESSONS, TRACKS } from '../data/tracks';
import soundEngine from '../utils/soundEngine';

const TRACK_ICONS = {
  html5: Code2,
  css3: Palette,
  javascript: Braces,
};

const ARENA_HUB_CATEGORIES = [
  {
    id: 'assignments',
    title: 'Practice Assignments',
    subtitle: 'Guided visual target-match labs with live sliders & sandbox checks.',
    modes: ['target-match'],
    icon: Sliders,
    accent: '#14B8A6',
    badge: 'VISUAL LABS',
  },
  {
    id: 'speed-logic',
    title: 'Speed & Logic Tests',
    subtitle: '30-second attribute recall sprints & reverse visual CSS puzzles.',
    modes: ['speed-recall', 'reverse-guess'],
    icon: Zap,
    accent: '#FF6B2B',
    badge: 'ARCADE SPRINT',
  },
  {
    id: 'bug-hunter',
    title: 'Code Fixing (Bug Hunter)',
    subtitle: 'Inspect broken UI snippets and squash silent HTML/CSS bugs.',
    modes: ['bug-hunter'],
    icon: Bug,
    accent: '#EF4444',
    badge: 'DEBUGGING',
  },
];

export default function Home({
  onOpenTrack,
  onSelectLesson,
  onLaunchChallenge,
  onGoArcade,
}) {
  const { user, userProfile } = useAuth();
  const [notifyJs, setNotifyJs] = useState(false);
  const [activeHubCategory, setActiveHubCategory] = useState(null);
  const [customDrillOpen, setCustomDrillOpen] = useState(false);

  useEffect(() => {
    if (!activeHubCategory) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveHubCategory(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeHubCategory]);

  const nickname =
    userProfile?.displayName ||
    user?.displayName ||
    user?.email?.split('@')[0] ||
    'Developer';

  const streak = userProfile?.streak ?? 0;
  const level = userProfile?.level ?? 1;
  const xp = userProfile?.xp ?? 0;

  const completedSet = useMemo(
    () => new Set(userProfile?.completedChallenges || []),
    [userProfile?.completedChallenges]
  );

  const nextLesson = useMemo(() => {
    return (
      ALL_TRACK_LESSONS.find((l) => !completedSet.has(l.id)) ||
      ALL_TRACK_LESSONS[0] ||
      null
    );
  }, [completedSet]);

  const hubChallenges = useMemo(() => {
    if (!activeHubCategory) return [];
    return ALL_ARENA_CHALLENGES.filter((c) =>
      activeHubCategory.modes.includes(c.mode)
    );
  }, [activeHubCategory]);

  const nextHubChallenge = useMemo(() => {
    return (
      hubChallenges.find((c) => !completedSet.has(c.id)) ||
      hubChallenges[0] ||
      null
    );
  }, [hubChallenges, completedSet]);

  return (
    <main className="relative z-10 max-w-6xl mx-auto px-6 py-9 space-y-10">
      {/* Two-Column Hero: Personalized Greeting + 3D Isometric DOM Layer Stack */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-2xl bg-[#262D37]/80 backdrop-blur-md border border-[#343D4B] p-6 sm:p-8 shadow-arcade grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-visible"
      >
        <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E232A] border border-[#343D4B] text-[11px] font-mono text-[#14B8A6]">
              <Sparkles className="w-3.5 h-3.5 text-[#FF6B2B]" />
              <span>GUIDED STUDIO TRACKS</span>
            </span>

            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E232A] border border-[#343D4B] text-[11px] font-mono text-slate-200">
              <Flame className="w-3.5 h-3.5 text-[#FF6B2B]" />
              <span>{streak}d Streak</span>
              <span className="text-slate-600">·</span>
              <Trophy className="w-3.5 h-3.5 text-[#14B8A6]" />
              <span className="text-[#14B8A6]">Lv.{level}</span>
              <span className="text-slate-600">·</span>
              <span>{xp} XP</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl xl:text-[42px] font-extrabold tracking-tight text-white leading-[1.12]">
            Welcome back, <span className="text-[#FF6B2B]">{nickname}</span>!
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            See how semantic HTML skeleton, CSS layout rules, and live browser pixels stack
            together—master every tag step by step.
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            {nextLesson && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  soundEngine.playClick();
                  onSelectLesson?.(nextLesson);
                }}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white font-bold text-sm shadow-orangeGlow transition-colors"
              >
                <span>Continue Learning</span>
                <span className="px-2 py-0.5 rounded-md bg-black/20 font-mono text-xs">
                  {nextLesson.tagOrProperty}
                </span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            )}

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setCustomDrillOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#1E232A] hover:bg-[#191e24] border border-[#14B8A6]/45 text-xs font-mono font-semibold text-[#14B8A6] transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Custom AI Drill</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <CursorTrackingBot />
          <span className="mt-1 text-[10px] font-mono uppercase tracking-widest text-slate-400">
            Markup Bot · Move Cursor or Click
          </span>
        </div>
      </motion.section>

      {/* Section 1: Choose Your Language Track */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-white">
              Choose Your Language Track
            </h2>
            <p className="text-xs text-slate-400">
              Start sequentially from Chapter 1 or jump to any tag/property lesson.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {TRACKS.map((track, idx) => {
            const Icon = TRACK_ICONS[track.id] || Code2;
            const total = track.lessons.length;
            const done = track.lessons.filter((l) => completedSet.has(l.id)).length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;

            if (track.locked) {
              return (
                <TiltCard3D
                  key={track.id}
                  spotlightColor="rgba(251, 191, 36, 0.14)"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.07 }}
                    className="relative h-full rounded-2xl bg-[#262D37]/80 border border-[#343D4B] hover:border-amber-400/60 p-6 shadow-arcade flex flex-col justify-between gap-5 overflow-hidden select-none group transition-colors"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className="relative space-y-3" style={{ transformStyle: 'preserve-3d' }}>
                      <div className="flex items-center justify-between" style={{ transformStyle: 'preserve-3d' }}>
                        <motion.div
                          animate={{ rotate: [0, 4, -4, 0] }}
                          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                          style={{ transform: 'translateZ(20px)' }}
                          className="p-2.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-300"
                        >
                          <Icon className="w-6 h-6" />
                        </motion.div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-[10px] font-mono font-bold animate-pulse">
                          <Lock className="w-3 h-3" />
                          UPCOMING
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl font-extrabold text-slate-200">
                          {track.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                          {track.subtitle}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setNotifyJs((prev) => !prev);
                      }}
                      className={`relative w-full py-2.5 px-4 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                        notifyJs
                          ? 'bg-[#14B8A6]/15 border-[#14B8A6] text-[#14B8A6]'
                          : 'bg-[#1E232A] border-[#343D4B] text-slate-300 hover:border-amber-400/50'
                      }`}
                    >
                      {notifyJs ? (
                        <>
                          <BellRing className="w-3.5 h-3.5" />
                          <span>Notified on Launch!</span>
                        </>
                      ) : (
                        <>
                          <Bell className="w-3.5 h-3.5" />
                          <span>Notify Me</span>
                        </>
                      )}
                    </button>
                  </motion.div>
                </TiltCard3D>
              );
            }

            return (
              <TiltCard3D
                key={track.id}
                spotlightColor={`${track.accent}28`}
              >
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.3, delay: idx * 0.07 }}
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenTrack(track.id);
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative w-full h-full text-left rounded-2xl bg-[#262D37] border border-[#343D4B] hover:border-[#FF6B2B]/80 p-6 shadow-arcade flex flex-col justify-between gap-5 transition-colors group overflow-hidden"
                >
                  <div className="relative space-y-3" style={{ transformStyle: 'preserve-3d' }}>
                    <div className="flex items-center justify-between" style={{ transformStyle: 'preserve-3d' }}>
                      <div
                        className="p-2.5 rounded-xl border transition-transform group-hover:scale-110"
                        style={{
                          transform: 'translateZ(20px)',
                          backgroundColor: `${track.accent}18`,
                          borderColor: `${track.accent}45`,
                          color: track.accent,
                        }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span
                        className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold"
                        style={{
                          backgroundColor: `${track.accent}18`,
                          color: track.accent,
                        }}
                      >
                        {track.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-extrabold text-white group-hover:text-[#FF6B2B] transition-colors">
                        {track.title}
                      </h3>
                      <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                        {track.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5 w-full">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-300">
                        {done} / {total} {track.unitLabel}
                      </span>
                      <span className="text-[#14B8A6] font-bold">{pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#1E232A] border border-[#343D4B] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: track.accent }}
                      />
                    </div>
                    <div className="pt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                      <span>Explore {track.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#FF6B2B] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.button>
              </TiltCard3D>
            );
          })}
        </div>
      </section>

      {/* Section 1.5: CSS Arcade Games & Interactive Visualizers */}
      <section className="space-y-4">
        <TiltCard3D spotlightColor="rgba(255, 107, 43, 0.14)">
          <div className="rounded-2xl bg-gradient-to-br from-[#262D37] via-[#262D37] to-[#1E232A] border border-[#343D4B] hover:border-[#FF6B2B]/65 p-6 shadow-arcade transition-colors">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FF6B2B]/15 border border-[#FF6B2B]/40 text-[#FF6B2B] text-[10px] font-mono font-bold">
                    <Gamepad2 className="w-3.5 h-3.5" />
                    30 INTERACTIVE LEVELS
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#14B8A6]/15 border border-[#14B8A6]/40 text-[#14B8A6] text-[10px] font-mono font-bold">
                    <Sliders className="w-3.5 h-3.5" />
                    3 LIVE CSS VISUALIZERS
                  </span>
                </div>

                <h2 className="text-xl font-extrabold text-white">
                  CSS Arcade Games &amp; Visualizers
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Practice Flexbox alignment, CSS Grid coordinates, and surgical CSS Selectors by playing live sandbox mini-games—or experiment freely with interactive visualizers.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onGoArcade?.('games', 'flexbox');
                  }}
                  className="rounded-xl bg-[#1E232A] hover:bg-[#191e24] border border-[#343D4B] hover:border-[#FF6B2B] p-3 text-left transition-colors group"
                >
                  <PlaneTakeoff className="w-4 h-4 text-[#FF6B2B] mb-1.5" />
                  <div className="text-xs font-bold text-white">Flexbox Jet-Dock</div>
                  <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                    {FLEXBOX_JET_DOCK_LEVELS.filter((l) => completedSet.has(l.id)).length}/10 levels
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onGoArcade?.('games', 'grid');
                  }}
                  className="rounded-xl bg-[#1E232A] hover:bg-[#191e24] border border-[#343D4B] hover:border-[#14B8A6] p-3 text-left transition-colors group"
                >
                  <Cpu className="w-4 h-4 text-[#14B8A6] mb-1.5" />
                  <div className="text-xs font-bold text-white">Grid Rover</div>
                  <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                    {GRID_ROVER_LEVELS.filter((l) => completedSet.has(l.id)).length}/10 levels
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onGoArcade?.('games', 'sniper');
                  }}
                  className="rounded-xl bg-[#1E232A] hover:bg-[#191e24] border border-[#343D4B] hover:border-amber-400 p-3 text-left transition-colors group"
                >
                  <Crosshair className="w-4 h-4 text-amber-300 mb-1.5" />
                  <div className="text-xs font-bold text-white">Selector Sniper</div>
                  <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                    {SELECTOR_SNIPER_LEVELS.filter((l) => completedSet.has(l.id)).length}/10 levels
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onGoArcade?.('visualizers', null);
                  }}
                  className="rounded-xl bg-[#14B8A6]/12 hover:bg-[#14B8A6]/20 border border-[#14B8A6]/50 hover:border-[#14B8A6] p-3 text-left transition-colors group"
                >
                  <Sliders className="w-4 h-4 text-[#14B8A6] mb-1.5" />
                  <div className="text-xs font-bold text-white">CSS Visualizers</div>
                  <div className="text-[10px] font-mono text-[#14B8A6] mt-0.5">
                    Flex · Grid · Box
                  </div>
                </button>
              </div>
            </div>
          </div>
        </TiltCard3D>
      </section>

      {/* Section 2: Direct "Practice Arena" Hub */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-white">
              Practice Arena Hub
            </h2>
            <p className="text-xs text-slate-400">
              Already know the theory? Jump straight into graded hands-on drills.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setCustomDrillOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#262D37] border border-[#14B8A6]/45 hover:border-[#14B8A6] text-xs font-mono font-semibold text-[#14B8A6] transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Custom AI Drill</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {ARENA_HUB_CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            const matching = ALL_ARENA_CHALLENGES.filter((c) =>
              cat.modes.includes(c.mode)
            );
            const cleared = matching.filter((c) => completedSet.has(c.id)).length;

            return (
              <TiltCard3D
                key={cat.id}
                spotlightColor={`${cat.accent}24`}
              >
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.15 + idx * 0.06 }}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveHubCategory(cat);
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="w-full h-full text-left rounded-2xl bg-[#262D37] border border-[#343D4B] hover:border-slate-500 p-5 shadow-arcade flex flex-col justify-between gap-4 transition-colors group"
                >
                  <div className="space-y-2.5" style={{ transformStyle: 'preserve-3d' }}>
                    <div className="flex items-center justify-between" style={{ transformStyle: 'preserve-3d' }}>
                      <div
                        className="p-2 rounded-xl border transition-transform group-hover:scale-110"
                        style={{
                          transform: 'translateZ(20px)',
                          backgroundColor: `${cat.accent}18`,
                          borderColor: `${cat.accent}45`,
                          color: cat.accent,
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">
                        {cleared}/{matching.length} cleared
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-white">{cat.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{cat.subtitle}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#343D4B] text-xs font-mono">
                    <span style={{ color: cat.accent }}>{cat.badge}</span>
                    <span className="inline-flex items-center gap-1 text-slate-200">
                      Open <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.button>
              </TiltCard3D>
            );
          })}
        </div>
      </section>

      {/* Practice Arena Category Picker Modal */}
      <AnimatePresence>
        {activeHubCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="w-full max-w-2xl rounded-2xl bg-[#262D37] border border-[#343D4B] shadow-arcade overflow-hidden flex flex-col max-h-[85vh]"
            >
              <div className="px-5 py-4 border-b border-[#343D4B] bg-[#1E232A] flex items-center justify-between gap-3">
                <div>
                  <span
                    className="text-[10px] font-mono font-bold uppercase"
                    style={{ color: activeHubCategory.accent }}
                  >
                    {activeHubCategory.badge}
                  </span>
                  <h3 className="text-lg font-extrabold text-white">
                    {activeHubCategory.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {nextHubChallenge && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        const target = nextHubChallenge;
                        setActiveHubCategory(null);
                        onLaunchChallenge(target);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white text-xs font-bold shadow-orangeGlow"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Play Next Unsolved</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveHubCategory(null);
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 overflow-y-auto space-y-2">
                {hubChallenges.map((ch) => {
                  const done = completedSet.has(ch.id);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setActiveHubCategory(null);
                        onLaunchChallenge(ch);
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left transition-colors ${
                        done
                          ? 'bg-[#14B8A6]/10 border-[#14B8A6]/40 hover:border-[#14B8A6]'
                          : 'bg-[#1E232A] border-[#343D4B] hover:border-[#FF6B2B]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {done ? (
                          <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0" />
                        ) : (
                          <Play className="w-3.5 h-3.5 text-[#FF6B2B] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white truncate">
                            {ch.title}
                          </p>
                          <p className="text-[11px] font-mono text-slate-400 truncate">
                            {ch.moduleTitle} · {ch.property}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-[#14B8A6] shrink-0">
                        +{ch.xpReward} XP
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CustomDrillModal
        isOpen={customDrillOpen}
        onClose={() => setCustomDrillOpen(false)}
        onLaunchDrill={(customCh) => onLaunchChallenge(customCh)}
      />
    </main>
  );
}
