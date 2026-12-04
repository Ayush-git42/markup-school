import React, { useState } from 'react';
import { Flame, LogOut, Trophy, Volume2, VolumeX, Zap } from 'lucide-react';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';
import soundEngine from '../utils/soundEngine';

export default function Navbar({ onLogoClick = null }) {
  const { user, userProfile, signOut } = useAuth();
  const [muted, setMuted] = useState(() => soundEngine.isMuted());

  const xp = userProfile?.xp ?? 0;
  const level = userProfile?.level ?? 1;
  const streak = userProfile?.streak ?? 0;
  const displayName = userProfile?.displayName || user?.displayName || 'Developer';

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
        <button
          type="button"
          onClick={() => {
            if (onLogoClick) {
              soundEngine.playClick();
              onLogoClick();
            }
          }}
          className="text-left focus:outline-none"
        >
          <Logo size="sm" />
        </button>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Streak Pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-mono">
            <Flame className="w-3.5 h-3.5 text-[#FF6B2B]" />
            <span className="text-white font-semibold">{streak}d</span>
          </div>

          {/* Level & XP Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-mono">
            <Trophy className="w-3.5 h-3.5 text-[#14B8A6]" />
            <span className="text-[#14B8A6] font-semibold">Lv.{level}</span>
            <span className="text-slate-500">·</span>
            <span className="inline-flex items-center gap-1 text-white font-semibold">
              <Zap className="w-3 h-3 text-[#FF6B2B]" />
              {xp} XP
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

          {/* User + Sign Out */}
          <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-[#343D4B]">
            <span className="text-xs font-medium text-slate-300 max-w-[140px] truncate">
              {displayName}
            </span>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-medium text-slate-300 hover:text-white hover:border-[#FF6B2B]/60 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
