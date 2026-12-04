import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import {
  ArrowLeft,
  Crown,
  Flame,
  Loader2,
  Medal,
  ShieldAlert,
  Trophy,
  Zap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { db, isFirebaseConfigured } from '../firebase/config';
import { calculateLevel } from '../utils/progressUpdater';
import soundEngine from '../utils/soundEngine';

export default function Leaderboard({ onBackHome }) {
  const { user, userProfile } = useAuth();
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      setLoading(false);
      setErrorMsg('Firebase Firestore is not configured in this environment.');
      return undefined;
    }

    const q = query(collection(db, 'users'), orderBy('xp', 'desc'), limit(25));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const rows = snapshot.docs.map((docSnap) => {
          const data = docSnap.data() || {};
          const xp = data.xp ?? 0;
          return {
            uid: docSnap.id,
            displayName:
              data.displayName || data.email?.split('@')[0] || 'Developer',
            xp,
            level: data.level ?? calculateLevel(xp),
            streak: data.streak ?? 0,
            completedCount: Array.isArray(data.completedChallenges)
              ? data.completedChallenges.length
              : 0,
          };
        });
        setLeaders(rows);
        setErrorMsg('');
        setLoading(false);
      },
      (err) => {
        console.warn('Leaderboard snapshot error:', err?.message);
        setErrorMsg(
          err?.message ||
            'Unable to query peer rankings. Verify Firestore security rules allow reading public user leaderboard fields.'
        );
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const currentRankIdx = leaders.findIndex((row) => row.uid === user?.uid);

  return (
    <main className="relative z-10 max-w-5xl mx-auto px-6 py-8 space-y-6">
      {/* Header */}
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
                Live Peer Leaderboard
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#14B8A6]/15 border border-[#14B8A6]/40 text-[11px] font-mono text-[#14B8A6]">
                <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
                REAL-TIME FIRESTORE
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              Top 25 active Markup School learners ranked live by verified XP.
            </p>
          </div>
        </div>

        {currentRankIdx >= 0 && (
          <div className="px-4 py-2 rounded-xl bg-[#FF6B2B]/15 border border-[#FF6B2B]/50 text-xs font-mono text-white">
            Your Rank: <span className="text-[#FF6B2B] font-extrabold">#{currentRankIdx + 1}</span> ·{' '}
            <span className="text-[#14B8A6] font-bold">{userProfile?.xp ?? 0} XP</span>
          </div>
        )}
      </div>

      {/* Leaderboard Card */}
      <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] shadow-arcade overflow-hidden">
        {loading ? (
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-400">
            <Loader2 className="w-6 h-6 animate-spin text-[#FF6B2B]" />
            <span className="text-xs font-mono">Syncing live rankings from Firestore...</span>
          </div>
        ) : errorMsg ? (
          <div className="p-8 flex flex-col items-center text-center gap-3">
            <ShieldAlert className="w-8 h-8 text-amber-400" />
            <h2 className="text-base font-bold text-white">Leaderboard Query Restricted</h2>
            <p className="text-xs font-mono text-slate-400 max-w-lg">{errorMsg}</p>
            {userProfile && (
              <div className="mt-2 rounded-xl bg-[#1E232A] border border-[#FF6B2B]/50 px-4 py-3 text-xs font-mono text-slate-200">
                Your Verified Profile: <strong className="text-white">{userProfile.displayName}</strong> · Lv.{userProfile.level ?? 1} · {userProfile.xp ?? 0} XP · {userProfile.streak ?? 0}d streak
              </div>
            )}
          </div>
        ) : leaders.length === 0 ? (
          <div className="py-16 text-center text-xs font-mono text-slate-400">
            No learners found in Firestore users collection yet.
          </div>
        ) : (
          <div className="divide-y divide-[#343D4B]">
            <div className="px-5 py-3 bg-[#1E232A] grid grid-cols-12 text-[11px] font-mono uppercase tracking-wider text-slate-400">
              <div className="col-span-2 sm:col-span-1">Rank</div>
              <div className="col-span-5 sm:col-span-5">Learner</div>
              <div className="col-span-2 text-center">Level</div>
              <div className="hidden sm:block sm:col-span-2 text-center">Streak</div>
              <div className="col-span-3 sm:col-span-2 text-right">XP</div>
            </div>

            {leaders.map((entry, idx) => {
              const rank = idx + 1;
              const isMe = entry.uid === user?.uid;

              return (
                <motion.div
                  key={entry.uid}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: Math.min(idx * 0.025, 0.35) }}
                  className={`px-5 py-3.5 grid grid-cols-12 items-center transition-colors ${
                    isMe
                      ? 'bg-[#FF6B2B]/12 border-l-4 border-l-[#FF6B2B]'
                      : 'hover:bg-[#1E232A]/60'
                  }`}
                >
                  <div className="col-span-2 sm:col-span-1 flex items-center gap-1.5 font-mono font-extrabold text-sm">
                    {rank === 1 ? (
                      <Crown className="w-5 h-5 text-amber-400" />
                    ) : rank === 2 ? (
                      <Medal className="w-5 h-5 text-slate-300" />
                    ) : rank === 3 ? (
                      <Medal className="w-5 h-5 text-amber-600" />
                    ) : (
                      <span className="text-slate-400">#{rank}</span>
                    )}
                  </div>

                  <div className="col-span-5 sm:col-span-5 flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 ${
                        isMe
                          ? 'bg-[#FF6B2B] text-white'
                          : 'bg-[#1E232A] border border-[#343D4B] text-[#14B8A6]'
                      }`}
                    >
                      {entry.displayName[0]?.toUpperCase() || 'D'}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white truncate">
                          {entry.displayName}
                        </span>
                        {isMe && (
                          <span className="px-1.5 py-0.5 rounded bg-[#FF6B2B] text-white text-[9px] font-mono font-extrabold shrink-0">
                            YOU
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">
                        {entry.completedCount} cleared
                      </span>
                    </div>
                  </div>

                  <div className="col-span-2 flex justify-center">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#1E232A] border border-[#343D4B] text-xs font-mono text-[#14B8A6] font-bold">
                      <Trophy className="w-3 h-3" />
                      Lv.{entry.level}
                    </span>
                  </div>

                  <div className="hidden sm:flex sm:col-span-2 justify-center">
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-300">
                      <Flame className="w-3.5 h-3.5 text-[#FF6B2B]" />
                      {entry.streak}d
                    </span>
                  </div>

                  <div className="col-span-3 sm:col-span-2 text-right font-mono font-extrabold text-sm text-white">
                    <span className="inline-flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-[#FF6B2B]" />
                      {entry.xp}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
