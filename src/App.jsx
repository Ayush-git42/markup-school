import React from 'react';
import { Flame, Grid3X3, ShieldCheck, Trophy, Zap } from 'lucide-react';
import Navbar from './components/Navbar';
import LandingAuth from './pages/LandingAuth';
import { useAuth } from './context/AuthContext';
import soundEngine from './utils/soundEngine';

function StudioZeroStatePreview() {
  const { userProfile, user } = useAuth();
  const xp = userProfile?.xp ?? 0;
  const level = userProfile?.level ?? 1;
  const streak = userProfile?.streak ?? 0;
  const completedCount = userProfile?.completedChallenges?.length ?? 0;
  const masteryPct = Math.round((completedCount / 48) * 100);

  return (
    <div className="min-h-screen bg-arcade-grid text-slate-100">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        {/* Welcome Banner */}
        <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-6 sm:p-8 shadow-arcade flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#14B8A6]">
              <ShieldCheck className="w-4 h-4" />
              <span>FIRESTORE REAL-TIME SYNC ACTIVE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Welcome to the Studio,{' '}
              <span className="text-[#FF6B2B]">
                {userProfile?.displayName || user?.displayName || 'Developer'}
              </span>
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              Your account is initialized cleanly with zero pre-populated stats. Phase 2 will
              unlock the 48-challenge curriculum tree, 4 interactive modes, and live iframe
              verification.
            </p>
          </div>

          <button
            type="button"
            onClick={() => soundEngine.playCombo(2)}
            className="shrink-0 px-4 py-2.5 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white text-sm font-semibold shadow-orangeGlow transition-all"
          >
            Test Arcade SFX
          </button>
        </section>

        {/* Live Zero-State Telemetry Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>TOTAL XP</span>
              <Zap className="w-4 h-4 text-[#FF6B2B]" />
            </div>
            <p className="text-3xl font-extrabold text-white mt-2">{xp} XP</p>
            <p className="text-xs text-slate-400 mt-1">Synced from users/{'{uid}'}</p>
          </div>

          <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>CURRENT LEVEL</span>
              <Trophy className="w-4 h-4 text-[#14B8A6]" />
            </div>
            <p className="text-3xl font-extrabold text-white mt-2">Level {level}</p>
            <p className="text-xs text-slate-400 mt-1">Beginner Arcade Tier</p>
          </div>

          <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>DAILY STREAK</span>
              <Flame className="w-4 h-4 text-[#FF6B2B]" />
            </div>
            <p className="text-3xl font-extrabold text-white mt-2">{streak} Days</p>
            <p className="text-xs text-slate-400 mt-1">Complete 1 drill to ignite</p>
          </div>

          <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>CURRICULUM MASTERY</span>
              <Grid3X3 className="w-4 h-4 text-[#14B8A6]" />
            </div>
            <p className="text-3xl font-extrabold text-white mt-2">{masteryPct}%</p>
            <p className="text-xs text-slate-400 mt-1">{completedCount} / 48 challenges cleared</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1E232A] flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-[#343D4B] border-t-[#FF6B2B] animate-spin" />
        <p className="text-xs font-mono text-slate-400 tracking-wider uppercase">
          Booting Markup School Studio...
        </p>
      </div>
    );
  }

  return user ? <StudioZeroStatePreview /> : <LandingAuth />;
}
