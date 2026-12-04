import React, { useState } from 'react';
import {
  Flame,
  FolderGit2,
  Gamepad2,
  Home,
  LayoutDashboard,
  LogOut,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';
import soundEngine from '../utils/soundEngine';

export default function Navbar({
  currentView = 'home',
  onGoHome = null,
  onGoArcade = null,
  onGoProjects = null,
  onGoLeaderboard = null,
  onGoProfile = null,
}) {
  const { user, userProfile, signOut } = useAuth();
  const [muted, setMuted] = useState(() => soundEngine.isMuted());

  const xp = userProfile?.xp ?? 0;
  const level = userProfile?.level ?? 1;
  const streak = userProfile?.streak ?? 0;
  const displayName =
    userProfile?.displayName ||
    user?.displayName ||
    user?.email?.split('@')[0] ||
    'Developer';

  const handleToggleMute = () => {
    setMuted(soundEngine.toggleMute());
  };

  const handleSignOut = async () => {
    soundEngine.playClick();
    await signOut();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#343D4B] bg-[#1E232A]/95 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => {
              if (onGoHome) {
                soundEngine.playClick();
                onGoHome();
              }
            }}
            className="text-left focus:outline-none"
          >
            <Logo size="sm" />
          </button>

          <nav className="hidden md:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onGoHome?.();
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                currentView === 'home'
                  ? 'bg-[#262D37] text-white border border-[#343D4B]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Home className="w-3.5 h-3.5 text-[#FF6B2B]" />
              <span>Tracks</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onGoArcade?.('games');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                currentView === 'arcade'
                  ? 'bg-[#262D37] text-white border border-[#FF6B2B]/60'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5 text-[#FF6B2B]" />
              <span>Arcade</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onGoProjects?.();
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                currentView === 'projects'
                  ? 'bg-[#262D37] text-white border border-[#14B8A6]/60'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FolderGit2 className="w-3.5 h-3.5 text-[#14B8A6]" />
              <span>Projects</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onGoLeaderboard?.();
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                currentView === 'leaderboard'
                  ? 'bg-[#262D37] text-white border border-amber-400/60'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-amber-300" />
              <span>Leaderboard</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onGoProfile?.();
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                currentView === 'profile'
                  ? 'bg-[#262D37] text-white border border-[#343D4B]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#14B8A6]" />
              <span>Dashboard</span>
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Mobile quick links */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onGoArcade?.('games');
            }}
            className={`md:hidden p-2 rounded-xl border transition-colors ${
              currentView === 'arcade'
                ? 'bg-[#FF6B2B]/15 border-[#FF6B2B] text-[#FF6B2B]'
                : 'bg-[#262D37] border-[#343D4B] text-slate-300'
            }`}
            title="Open Arcade Games"
            aria-label="Open Arcade Games"
          >
            <Gamepad2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onGoProjects?.();
            }}
            className={`md:hidden p-2 rounded-xl border transition-colors ${
              currentView === 'projects'
                ? 'bg-[#14B8A6]/15 border-[#14B8A6] text-[#14B8A6]'
                : 'bg-[#262D37] border-[#343D4B] text-slate-300'
            }`}
            title="Open Capstone Projects"
            aria-label="Open Capstone Projects"
          >
            <FolderGit2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onGoLeaderboard?.();
            }}
            className={`md:hidden p-2 rounded-xl border transition-colors ${
              currentView === 'leaderboard'
                ? 'bg-amber-400/15 border-amber-400 text-amber-300'
                : 'bg-[#262D37] border-[#343D4B] text-slate-300'
            }`}
            title="Open Peer Leaderboard"
            aria-label="Open Peer Leaderboard"
          >
            <Users className="w-4 h-4" />
          </button>
          {/* Streak Pill */}
          <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-mono whitespace-nowrap shrink-0">
            <Flame className="w-3.5 h-3.5 text-[#FF6B2B] shrink-0" />
            <span className="text-white font-semibold">{streak}d</span>
          </div>

          {/* Level & XP Pill */}
          <div className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-mono whitespace-nowrap shrink-0">
            <Trophy className="w-3.5 h-3.5 text-[#14B8A6] shrink-0" />
            <span className="text-[#14B8A6] font-semibold">Lv.{level}</span>
            <span className="text-slate-500 hidden sm:inline">·</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-white font-semibold whitespace-nowrap">
              <Zap className="w-3 h-3 text-[#FF6B2B] shrink-0" />
              <span>{xp} XP</span>
            </span>
          </div>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={handleToggleMute}
            className="p-2 rounded-xl bg-[#262D37] border border-[#343D4B] text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
            title={muted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            aria-label={muted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
          >
            {muted ? (
              <VolumeX className="w-4 h-4 text-slate-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#14B8A6]" />
            )}
          </button>

          {/* Clickable Profile Avatar + Name Pill */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onGoProfile?.();
            }}
            className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl border transition-colors ${
              currentView === 'profile'
                ? 'bg-[#FF6B2B]/15 border-[#FF6B2B] text-white'
                : 'bg-[#262D37] border-[#343D4B] text-slate-200 hover:border-[#14B8A6]'
            }`}
            title="Open My Profile & Dashboard"
          >
            <span className="w-5 h-5 rounded-md bg-[#FF6B2B] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
              {displayName[0]?.toUpperCase() || 'D'}
            </span>
            <span className="hidden sm:inline text-xs font-semibold max-w-[110px] truncate">
              {displayName}
            </span>
          </button>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-medium text-slate-300 hover:text-white hover:border-[#FF6B2B]/60 transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
