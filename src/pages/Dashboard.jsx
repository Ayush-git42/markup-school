import React from 'react';
import { Flame, Grid3X3, Play, Trophy, Zap } from 'lucide-react';
import MasteryHeatmap from '../components/MasteryHeatmap';
import CurriculumTree from '../components/CurriculumTree';
import { useAuth } from '../context/AuthContext';
import { ALL_CHALLENGES } from '../data/curriculum';
import { getLevelProgress } from '../utils/progressUpdater';
import soundEngine from '../utils/soundEngine';

export default function Dashboard({ onSelectChallenge }) {
  const { user, userProfile } = useAuth();
  const xp = userProfile?.xp ?? 0;
  const streak = userProfile?.streak ?? 0;
  const completed = userProfile?.completedChallenges ?? [];
  const masteryPct = Math.round((completed.length / ALL_CHALLENGES.length) * 100);
  const levelInfo = getLevelProgress(xp);

  const nextUnfinished =
    ALL_CHALLENGES.find((ch) => !completed.includes(ch.id)) || ALL_CHALLENGES[0];

  return (
    <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
      {/* Studio Hero Summary */}
      <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-6 sm:p-7 shadow-arcade flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-2 flex-1">
          <p className="text-xs font-mono uppercase tracking-wider text-[#14B8A6]">
            Dark Slate Arcade Studio
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Ready to train,{' '}
            <span className="text-[#FF6B2B]">
              {userProfile?.displayName || user?.displayName || 'Developer'}
            </span>
          </h1>
          <div className="max-w-md pt-1 space-y-1.5">
            <div className="flex justify-between text-[11px] font-mono text-slate-300">
              <span>Level {levelInfo.level} Progress</span>
              <span>
                {levelInfo.xpIntoLevel} / {levelInfo.xpRequired} XP
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#1E232A] overflow-hidden border border-[#343D4B]">
              <div
                className="h-full bg-gradient-to-r from-[#FF6B2B] to-[#14B8A6] transition-all duration-500"
                style={{ width: `${levelInfo.percent}%` }}
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onSelectChallenge(nextUnfinished);
          }}
          className="shrink-0 inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white font-semibold text-sm shadow-orangeGlow transition-all"
        >
          <Play className="w-4 h-4" />
          <span>
            {completed.length === 0
              ? 'Start Lesson 1'
              : `Continue: ${nextUnfinished.title}`}
          </span>
        </button>
      </section>

      {/* Live Telemetry Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>TOTAL XP</span>
            <Zap className="w-4 h-4 text-[#FF6B2B]" />
          </div>
          <p className="text-2xl font-extrabold text-white mt-1.5">{xp} XP</p>
        </div>

        <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>LEVEL</span>
            <Trophy className="w-4 h-4 text-[#14B8A6]" />
          </div>
          <p className="text-2xl font-extrabold text-white mt-1.5">Level {levelInfo.level}</p>
        </div>

        <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>STREAK</span>
            <Flame className="w-4 h-4 text-[#FF6B2B]" />
          </div>
          <p className="text-2xl font-extrabold text-white mt-1.5">{streak} Days</p>
        </div>

        <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>MASTERY</span>
            <Grid3X3 className="w-4 h-4 text-[#14B8A6]" />
          </div>
          <p className="text-2xl font-extrabold text-white mt-1.5">
            {masteryPct}%{' '}
            <span className="text-xs font-mono font-normal text-slate-400">
              ({completed.length}/48)
            </span>
          </p>
        </div>
      </section>

      {/* 48-Tile Mastery Heatmap */}
      <MasteryHeatmap
        completedChallenges={completed}
        onSelectChallenge={onSelectChallenge}
      />

      {/* 8-Module Curriculum Tree */}
      <CurriculumTree
        completedChallenges={completed}
        onSelectChallenge={onSelectChallenge}
      />
    </main>
  );
}
