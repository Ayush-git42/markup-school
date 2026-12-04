import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ChallengeArena from './components/ChallengeArena';
import Dashboard from './pages/Dashboard';
import LandingAuth from './pages/LandingAuth';
import { useAuth } from './context/AuthContext';

export default function App() {
  const { user, loading } = useAuth();
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [comboCount, setComboCount] = useState(0);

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

  if (!user) {
    return <LandingAuth />;
  }

  return (
    <div className="min-h-screen bg-arcade-grid text-slate-100">
      <Navbar onLogoClick={() => setActiveChallenge(null)} />

      {activeChallenge ? (
        <ChallengeArena
          key={activeChallenge.id}
          challenge={activeChallenge}
          comboCount={comboCount}
          onIncrementCombo={() => setComboCount((c) => c + 1)}
          onResetCombo={() => setComboCount(0)}
          onSelectChallenge={(ch) => setActiveChallenge(ch)}
          onBack={() => setActiveChallenge(null)}
        />
      ) : (
        <Dashboard onSelectChallenge={(ch) => setActiveChallenge(ch)} />
      )}
    </div>
  );
}
