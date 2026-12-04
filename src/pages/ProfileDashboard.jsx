import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Edit3,
  Eye,
  Flame,
  Grid3X3,
  Lock,
  Save,
  Trophy,
  User,
  Zap,
} from 'lucide-react';
import MasteryHeatmap from '../components/MasteryHeatmap';
import MasteryCertificateModal from '../components/MasteryCertificateModal';
import RankPrism3D from '../components/RankPrism3D';
import { useAuth } from '../context/AuthContext';
import { ALL_TRACK_LESSONS, TRACKS } from '../data/tracks';
import { getLevelProgress } from '../utils/progressUpdater';
import soundEngine from '../utils/soundEngine';

export default function ProfileDashboard({ onBackHome, onSelectLesson }) {
  const { user, userProfile, updateDisplayName } = useAuth();
  const initialName =
    userProfile?.displayName ||
    user?.displayName ||
    user?.email?.split('@')[0] ||
    '';

  const [nickname, setNickname] = useState(initialName);
  const [savingName, setSavingName] = useState(false);
  const [nameFeedback, setNameFeedback] = useState({ type: '', text: '' });
  const [activeCert, setActiveCert] = useState(null);

  const unlockedTracks = useMemo(
    () => TRACKS.filter((t) => !t.locked),
    []
  );

  const xp = userProfile?.xp ?? 0;
  const streak = userProfile?.streak ?? 0;
  const completedSet = useMemo(
    () => new Set(userProfile?.completedChallenges || []),
    [userProfile?.completedChallenges]
  );

  const trackLessonIds = useMemo(
    () => new Set(ALL_TRACK_LESSONS.map((l) => l.id)),
    []
  );
  const completedTrackLessons = useMemo(
    () => ALL_TRACK_LESSONS.filter((l) => completedSet.has(l.id)),
    [completedSet]
  );
  const masteryPct =
    trackLessonIds.size > 0
      ? Math.round((completedTrackLessons.length / trackLessonIds.size) * 100)
      : 0;
  const levelInfo = getLevelProgress(xp);

  const handleSaveName = async (e) => {
    e.preventDefault();
    if (!nickname.trim() || savingName) return;
    soundEngine.playClick();
    setSavingName(true);
    setNameFeedback({ type: '', text: '' });

    try {
      const saved = await updateDisplayName(nickname);
      soundEngine.playSuccess();
      setNickname(saved);
      setNameFeedback({
        type: 'success',
        text: `Nickname updated to "${saved}" in Firebase & Firestore!`,
      });
    } catch (err) {
      soundEngine.playError();
      setNameFeedback({
        type: 'error',
        text: err?.message || 'Could not update nickname.',
      });
    } finally {
      setSavingName(false);
    }
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="relative z-10 max-w-6xl mx-auto px-6 py-8 space-y-8"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onBackHome();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-medium text-slate-200 hover:border-slate-500"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <span className="text-xs font-mono text-[#14B8A6] uppercase tracking-wider">
          My Profile &amp; Mastery Dashboard
        </span>
      </div>

      {/* Editable Nickname & Level Card */}
      <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-6 shadow-arcade grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-[#FF6B2B]/15 border border-[#FF6B2B]/40 flex items-center justify-center text-[#FF6B2B] font-extrabold text-lg shrink-0">
                {(userProfile?.displayName || initialName || 'M')[0].toUpperCase()}
              </div>
              <div className="min-w-0">
                <h1 className="text-xl font-extrabold text-white truncate">
                  {userProfile?.displayName || initialName || 'Developer'}
                </h1>
                <p className="text-xs font-mono text-slate-400 truncate">{user?.email}</p>
              </div>
            </div>

            <RankPrism3D level={levelInfo.level} streak={streak} xp={xp} />
          </div>

          <form onSubmit={handleSaveName} className="space-y-2.5">
            <label className="flex items-center gap-1.5 text-xs font-mono text-slate-300">
              <Edit3 className="w-3.5 h-3.5 text-[#14B8A6]" />
              <span>Edit Nickname / Display Name</span>
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  maxLength={32}
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="Your custom nickname"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#1E232A] border border-[#343D4B] text-sm text-white focus:outline-none focus:border-[#FF6B2B]"
                />
              </div>
              <button
                type="submit"
                disabled={savingName || !nickname.trim()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white text-xs font-bold shadow-orangeGlow disabled:opacity-50"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{savingName ? 'Saving...' : 'Save Name'}</span>
              </button>
            </div>

            {nameFeedback.text && (
              <p
                className={`text-xs font-mono ${
                  nameFeedback.type === 'success' ? 'text-[#14B8A6]' : 'text-red-300'
                }`}
              >
                {nameFeedback.text}
              </p>
            )}
          </form>
        </div>

        {/* Animated Level Bar */}
        <div className="lg:col-span-6 rounded-xl bg-[#1E232A] border border-[#343D4B] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-[#14B8A6]">
              Level {levelInfo.level} Progress
            </span>
            <span className="text-xs font-mono text-slate-300">
              {levelInfo.xpIntoLevel} / {levelInfo.xpRequired} XP
            </span>
          </div>
          <div className="h-3 rounded-full bg-[#262D37] border border-[#343D4B] overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${levelInfo.percent}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-[#FF6B2B] to-[#14B8A6]"
            />
          </div>
          <p className="text-xs text-slate-400">
            Zero demo data: stats reflect your real verified Firestore activity.
          </p>
        </div>
      </section>

      {/* Stats Grid */}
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
          <p className="text-2xl font-extrabold text-white mt-1.5">
            Level {levelInfo.level}
          </p>
        </div>

        <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>DAILY STREAK</span>
            <Flame className="w-4 h-4 text-[#FF6B2B]" />
          </div>
          <p className="text-2xl font-extrabold text-white mt-1.5">{streak} Days</p>
        </div>

        <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>TRACK MASTERY</span>
            <Grid3X3 className="w-4 h-4 text-[#14B8A6]" />
          </div>
          <p className="text-2xl font-extrabold text-white mt-1.5">
            {masteryPct}%{' '}
            <span className="text-xs font-mono font-normal text-slate-400">
              ({completedTrackLessons.length}/{trackLessonIds.size})
            </span>
          </p>
        </div>
      </section>

      {/* Track Mastery Certificates */}
      <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 shadow-arcade space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#FF6B2B]" />
            <h2 className="text-sm font-bold text-white">
              Verifiable Track Mastery Certificates
            </h2>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            Reaches 100% per track to unlock Verification ID &amp; downloadable credential
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {unlockedTracks.map((track) => {
            const total = track.lessons.length;
            const done = track.lessons.filter((l) => completedSet.has(l.id)).length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            const unlocked = total > 0 && done >= total;

            return (
              <div
                key={track.id}
                className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                  unlocked
                    ? 'bg-[#14B8A6]/10 border-[#14B8A6]/60'
                    : 'bg-[#1E232A] border-[#343D4B]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className="text-[10px] font-mono font-bold uppercase"
                      style={{ color: track.accent }}
                    >
                      {track.badge}
                    </span>
                    <h3 className="text-base font-extrabold text-white mt-0.5">
                      {track.title} Track Certificate
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mt-1">
                      {done} / {total} modules completed ({pct}%)
                    </p>
                  </div>

                  {unlocked ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#14B8A6] text-[#0f172a] text-[10px] font-mono font-extrabold">
                      <CheckCircle2 className="w-3 h-3" />
                      UNLOCKED
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#262D37] border border-[#343D4B] text-amber-300 text-[10px] font-mono">
                      <Lock className="w-3 h-3" />
                      IN PROGRESS
                    </span>
                  )}
                </div>

                <div className="h-2 rounded-full bg-[#262D37] border border-[#343D4B] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: track.accent }}
                  />
                </div>

                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveCert({
                        track,
                        done,
                        total,
                        samplePreview: !unlocked,
                      });
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                      unlocked
                        ? 'bg-[#14B8A6] hover:bg-[#0d9488] text-[#0f172a]'
                        : 'bg-[#262D37] border border-[#343D4B] hover:border-[#FF6B2B] text-slate-200'
                    }`}
                  >
                    {unlocked ? (
                      <>
                        <Award className="w-3.5 h-3.5" />
                        <span>View &amp; Download Certificate</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5 text-[#FF6B2B]" />
                        <span>Preview Sample Certificate</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Skill Mastery Heatmap (moved here out of Home) */}
      <MasteryHeatmap
        completedChallenges={userProfile?.completedChallenges || []}
        onSelectLesson={onSelectLesson}
      />

      {/* Completed Tags & Properties */}
      <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 shadow-arcade space-y-3">
        <h2 className="text-sm font-bold text-white">
          Completed Tags &amp; Properties ({completedTrackLessons.length})
        </h2>
        {completedTrackLessons.length === 0 ? (
          <p className="text-xs text-slate-400">
            No tags or properties mastered yet. Complete your first HTML5 or CSS3 lesson
            challenge to unlock badges here!
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {completedTrackLessons.map((lesson) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onSelectLesson(lesson);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#14B8A6]/15 border border-[#14B8A6]/40 text-xs font-mono text-[#14B8A6] hover:bg-[#14B8A6]/25"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{lesson.tagOrProperty}</span>
              </button>
            ))}
          </div>
        )}
      </section>
      <MasteryCertificateModal
        isOpen={Boolean(activeCert)}
        onClose={() => setActiveCert(null)}
        track={activeCert?.track}
        learnerName={userProfile?.displayName || initialName || 'Developer'}
        uid={user?.uid}
        completedCount={activeCert?.done ?? 0}
        totalCount={activeCert?.total ?? 0}
        samplePreview={activeCert?.samplePreview ?? false}
      />
    </motion.main>
  );
}
