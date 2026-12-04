import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Box,
  Cpu,
  Crosshair,
  Gamepad2,
  LayoutGrid,
  PlaneTakeoff,
  Sliders,
  Trophy,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  FLEXBOX_JET_DOCK_LEVELS,
  GRID_ROVER_LEVELS,
  SELECTOR_SNIPER_LEVELS,
} from '../data/arcadeGamesData';
import FlexboxJetDockGame from '../components/games/FlexboxJetDockGame';
import GridRoverGame from '../components/games/GridRoverGame';
import SelectorSniperGame from '../components/games/SelectorSniperGame';
import FlexboxVisualizer from '../components/visualizers/FlexboxVisualizer';
import GridVisualizer from '../components/visualizers/GridVisualizer';
import BoxModelVisualizer from '../components/visualizers/BoxModelVisualizer';
import { recordChallengeSolve } from '../utils/progressUpdater';
import soundEngine from '../utils/soundEngine';

const GAME_CARDS = [
  {
    id: 'flexbox',
    title: 'Flexbox Jet-Dock',
    subtitle: 'Align drones onto docking pads along main & cross axes.',
    icon: PlaneTakeoff,
    accent: '#FF6B2B',
    levels: FLEXBOX_JET_DOCK_LEVELS,
  },
  {
    id: 'grid',
    title: 'Grid Rover',
    subtitle: 'Navigate surface rovers onto Energy Cores while dodging hazards.',
    icon: Cpu,
    accent: '#14B8A6',
    levels: GRID_ROVER_LEVELS,
  },
  {
    id: 'sniper',
    title: 'Selector Sniper',
    subtitle: 'Target exact DOM nodes with surgical CSS combinators & pseudo-classes.',
    icon: Crosshair,
    accent: '#FBBF24',
    levels: SELECTOR_SNIPER_LEVELS,
  },
];

const VISUALIZER_TABS = [
  {
    id: 'flex',
    title: 'Flexbox Axis Studio',
    subtitle: 'Live main/cross axis arrows + copyable CSS',
    icon: Sliders,
    accent: '#FF6B2B',
  },
  {
    id: 'grid',
    title: 'Grid Track & Span',
    subtitle: 'Interactive fr ratios, rows, gaps & span tiles',
    icon: LayoutGrid,
    accent: '#14B8A6',
  },
  {
    id: 'box',
    title: 'Box Model Inspector',
    subtitle: 'content-box vs border-box dimension math',
    icon: Box,
    accent: '#FBBF24',
  },
];

export default function ArcadeGames({
  initialSection = 'games',
  initialGame = 'flexbox',
  initialVisualizer = 'flex',
  onBackHome,
}) {
  const { user, userProfile } = useAuth();
  const [section, setSection] = useState(initialSection);
  const [activeGame, setActiveGame] = useState(initialGame);
  const [activeVisualizer, setActiveVisualizer] = useState(initialVisualizer);

  useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  useEffect(() => {
    if (initialGame) setActiveGame(initialGame);
  }, [initialGame]);

  useEffect(() => {
    if (initialVisualizer) setActiveVisualizer(initialVisualizer);
  }, [initialVisualizer]);

  const completedIds = userProfile?.completedChallenges || [];
  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const totalArcadeCleared = useMemo(() => {
    return GAME_CARDS.reduce(
      (sum, g) => sum + g.levels.filter((lv) => completedSet.has(lv.id)).length,
      0
    );
  }, [completedSet]);

  const handleLevelComplete = async (challengePayload) => {
    if (!user?.uid) return null;
    try {
      return await recordChallengeSolve({
        uid: user.uid,
        challenge: challengePayload,
        comboCount: 1,
      });
    } catch (err) {
      console.error('Arcade XP save failed:', err);
      return null;
    }
  };

  return (
    <main className="relative z-10 max-w-6xl mx-auto px-6 py-8 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {onBackHome && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onBackHome();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#262D37] border border-[#343D4B] hover:border-[#FF6B2B] text-xs font-semibold text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back Home</span>
            </button>
          )}
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                CSS Arcade &amp; Visualizers
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#262D37] border border-[#343D4B] text-[11px] font-mono text-[#14B8A6]">
                <Trophy className="w-3.5 h-3.5 text-[#FF6B2B]" />
                {totalArcadeCleared} / 30 Cleared
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              Master Flexbox, Grid, CSS Selectors &amp; the Box Model through interactive sandbox challenges.
            </p>
          </div>
        </div>

        {/* Section Switcher: Games vs Interactive Visualizers */}
        <div className="inline-flex p-1 rounded-2xl bg-[#262D37] border border-[#343D4B]">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSection('games');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              section === 'games'
                ? 'bg-[#FF6B2B] text-white shadow-orangeGlow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Arcade Games (30)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSection('visualizers');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              section === 'visualizers'
                ? 'bg-[#14B8A6] text-[#0f172a]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>Interactive Visualizers</span>
          </button>
        </div>
      </div>

      {section === 'games' ? (
        <motion.div
          key="arcade-games-tab"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-5"
        >
          {/* 3 Game Switcher Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {GAME_CARDS.map((card) => {
              const Icon = card.icon;
              const cleared = card.levels.filter((lv) => completedSet.has(lv.id)).length;
              const isSelected = activeGame === card.id;

              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveGame(card.id);
                  }}
                  className={`text-left rounded-2xl p-4 border transition-all flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#262D37] border-[#FF6B2B] shadow-[0_0_24px_rgba(255,107,43,0.16)]'
                      : 'bg-[#262D37]/70 border-[#343D4B] hover:border-slate-500'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="p-2.5 rounded-xl border shrink-0"
                      style={{
                        backgroundColor: `${card.accent}18`,
                        borderColor: `${card.accent}45`,
                        color: card.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-white">{card.title}</h3>
                      <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-[#14B8A6] font-bold shrink-0">
                    {cleared}/10
                  </span>
                </button>
              );
            })}
          </div>

          {activeGame === 'flexbox' && (
            <FlexboxJetDockGame
              completedIds={completedIds}
              onLevelComplete={handleLevelComplete}
            />
          )}
          {activeGame === 'grid' && (
            <GridRoverGame
              completedIds={completedIds}
              onLevelComplete={handleLevelComplete}
            />
          )}
          {activeGame === 'sniper' && (
            <SelectorSniperGame
              completedIds={completedIds}
              onLevelComplete={handleLevelComplete}
            />
          )}
        </motion.div>
      ) : (
        <motion.div
          key="arcade-visualizers-tab"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-5"
        >
          {/* 3 Visualizer Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {VISUALIZER_TABS.map((vis) => {
              const Icon = vis.icon;
              const isSelected = activeVisualizer === vis.id;

              return (
                <button
                  key={vis.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveVisualizer(vis.id);
                  }}
                  className={`text-left rounded-2xl p-4 border transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'bg-[#262D37] border-[#14B8A6] shadow-[0_0_24px_rgba(20,184,166,0.16)]'
                      : 'bg-[#262D37]/70 border-[#343D4B] hover:border-slate-500'
                  }`}
                >
                  <div
                    className="p-2.5 rounded-xl border shrink-0"
                    style={{
                      backgroundColor: `${vis.accent}18`,
                      borderColor: `${vis.accent}45`,
                      color: vis.accent,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-white">{vis.title}</h3>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      {vis.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {activeVisualizer === 'flex' && <FlexboxVisualizer />}
          {activeVisualizer === 'grid' && <GridVisualizer />}
          {activeVisualizer === 'box' && <BoxModelVisualizer />}
        </motion.div>
      )}
    </main>
  );
}
