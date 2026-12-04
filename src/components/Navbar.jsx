import React, { useState } from 'react';
import {
  Flame,
  FolderGit2,
  Gamepad2,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  X,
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const navItems = [
    {
      id: 'home',
      label: 'Tracks',
      icon: Home,
      iconColor: 'text-[#FF6B2B]',
      activeBorder: 'border-[#343D4B]',
      onClick: () => onGoHome?.(),
    },
    {
      id: 'arcade',
      label: 'Arcade',
      icon: Gamepad2,
      iconColor: 'text-[#FF6B2B]',
      activeBorder: 'border-[#FF6B2B]/60',
      onClick: () => onGoArcade?.('games'),
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: FolderGit2,
      iconColor: 'text-[#14B8A6]',
      activeBorder: 'border-[#14B8A6]/60',
      onClick: () => onGoProjects?.(),
    },
    {
      id: 'leaderboard',
      label: 'Leaderboard',
      icon: Users,
      iconColor: 'text-amber-300',
      activeBorder: 'border-amber-400/60',
      onClick: () => onGoLeaderboard?.(),
    },
    {
      id: 'profile',
      label: 'Dashboard',
      icon: LayoutDashboard,
      iconColor: 'text-[#14B8A6]',
      activeBorder: 'border-[#343D4B]',
      onClick: () => onGoProfile?.(),
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#343D4B] bg-[#1E232A]/95 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 w-full max-w-7xl mx-auto px-4 h-16">
        <div className="flex items-center gap-3 xl:gap-4 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (onGoHome) {
                soundEngine.playClick();
                setMobileMenuOpen(false);
                onGoHome();
              }
            }}
            className="text-left focus:outline-none shrink-0"
          >
            <Logo size="sm" />
          </button>

          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    item.onClick();
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs xl:text-sm font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? `bg-[#262D37] text-white border ${item.activeBorder}`
                      : 'text-slate-400 hover:text-white border border-transparent'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${item.iconColor} shrink-0`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="ml-auto flex items-center gap-2 shrink-0">
          {/* Visual divider separating Nav tabs from player stats */}
          <span
            className="hidden lg:block h-5 w-px bg-slate-700/80 mx-1 shrink-0"
            aria-hidden="true"
          />

          {/* Combined Compact Status Pill (Streak • Level • XP) */}
          <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-mono whitespace-nowrap shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 text-white font-semibold">
              <Flame className="w-3.5 h-3.5 text-[#FF6B2B] shrink-0" />
              <span>{streak}d</span>
            </span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span className="inline-flex items-center gap-1 text-[#14B8A6] font-semibold">
              <Trophy className="w-3.5 h-3.5 text-[#14B8A6] shrink-0" />
              <span>Lv.{level}</span>
            </span>
            <span className="text-slate-600">•</span>
            <span className="inline-flex items-center gap-1 text-white font-semibold">
              <Zap className="w-3 h-3 text-[#FF6B2B] shrink-0" />
              <span>{xp} XP</span>
            </span>
          </div>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={handleToggleMute}
            className="p-2 rounded-xl bg-[#262D37] border border-[#343D4B] text-slate-300 hover:text-white hover:border-slate-500 transition-colors shrink-0"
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
              setMobileMenuOpen(false);
              onGoProfile?.();
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border transition-colors whitespace-nowrap shrink-0 ${
              currentView === 'profile'
                ? 'bg-[#FF6B2B]/15 border-[#FF6B2B] text-white'
                : 'bg-[#262D37] border-[#343D4B] text-slate-200 hover:border-[#14B8A6]'
            }`}
            title="Open My Profile & Dashboard"
          >
            <span className="w-5 h-5 rounded-md bg-[#FF6B2B] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
              {displayName[0]?.toUpperCase() || 'D'}
            </span>
            <span className="hidden md:inline text-xs font-semibold max-w-[90px] xl:max-w-[115px] truncate">
              {displayName}
            </span>
          </button>

          {/* Sign Out Button */}
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-medium text-slate-300 hover:text-white hover:border-[#FF6B2B]/60 transition-colors whitespace-nowrap shrink-0"
            title="Sign Out"
            aria-label="Sign Out"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>

          {/* Mobile/Tablet Menu Toggle (< lg) */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setMobileMenuOpen((o) => !o);
            }}
            className="lg:hidden p-2 rounded-xl bg-[#262D37] border border-[#343D4B] text-slate-200 hover:border-[#FF6B2B] transition-colors shrink-0"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer (< lg) */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#343D4B] bg-[#1E232A] px-4 py-3 flex flex-wrap gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setMobileMenuOpen(false);
                  item.onClick();
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  isActive
                    ? `bg-[#262D37] text-white ${item.activeBorder}`
                    : 'bg-[#262D37]/60 text-slate-300 border-[#343D4B]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${item.iconColor}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
