import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Play } from 'lucide-react';
import TrackHeader3D from '../components/TrackHeader3D';
import { useAuth } from '../context/AuthContext';
import { getTrackById } from '../data/tracks';
import soundEngine from '../utils/soundEngine';

export default function TrackExplorer({ trackId, onBackHome, onSelectLesson }) {
  const { userProfile } = useAuth();
  const track = getTrackById(trackId);
  const completedSet = new Set(userProfile?.completedChallenges || []);

  if (!track) {
    return (
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-10">
        <p className="text-slate-300">Track not found.</p>
      </main>
    );
  }

  const total = track.lessons.length;
  const done = track.lessons.filter((l) => completedSet.has(l.id)).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const firstUnlearned =
    track.lessons.find((l) => !completedSet.has(l.id)) || track.lessons[0];

  return (
    <motion.main
      key={track.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="relative z-10 max-w-5xl mx-auto px-6 py-8 space-y-8"
    >
      {/* Top Track Banner */}
      <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-6 sm:p-7 shadow-arcade space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onBackHome();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E232A] border border-[#343D4B] text-xs font-medium text-slate-200 hover:border-slate-500"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Tracks</span>
          </button>

          <span
            className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold"
            style={{
              backgroundColor: `${track.accent}18`,
              color: track.accent,
            }}
          >
            {track.chapters.length} CHAPTERS · {total} LESSONS
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 flex-1">
            <h1 className="text-3xl font-extrabold text-white">
              {track.title} Structured Explorer
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">{track.subtitle}</p>

            <div className="max-w-md pt-2 space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">
                  {done} / {total} {track.unitLabel}
                </span>
                <span className="text-[#14B8A6] font-bold">{pct}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#1E232A] border border-[#343D4B] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.6 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: track.accent }}
                />
              </div>
            </div>

            {firstUnlearned && (
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onSelectLesson(firstUnlearned);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white font-bold text-sm shadow-orangeGlow transition-all"
                >
                  <Play className="w-4 h-4" />
                  <span>
                    {done === 0
                      ? 'Start from Beginning'
                      : `Continue: ${firstUnlearned.tagOrProperty}`}
                  </span>
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col items-center shrink-0">
            <TrackHeader3D trackId={track.id} />
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
              {track.id === 'css3' ? 'Hover 3D Box Model' : 'Hover 3D DOM Layers'}
            </span>
          </div>
        </div>
      </section>

      {/* Chapter-by-Chapter Tag / Property Cards */}
      <section className="space-y-6">
        {track.chapters.map((chapter, cIdx) => {
          const chapterDone = chapter.lessons.filter((l) =>
            completedSet.has(l.id)
          ).length;

          return (
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: cIdx * 0.05 }}
              className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 sm:p-6 shadow-arcade space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#343D4B]">
                <div>
                  <span
                    className="text-[11px] font-mono font-bold uppercase"
                    style={{ color: track.accent }}
                  >
                    Chapter {chapter.number}
                  </span>
                  <h2 className="text-lg font-extrabold text-white">
                    {chapter.title}
                  </h2>
                  <p className="text-xs text-slate-400">{chapter.subtitle}</p>
                </div>

                <span className="px-3 py-1 rounded-xl bg-[#1E232A] border border-[#343D4B] text-xs font-mono text-slate-300">
                  {chapterDone} / {chapter.lessons.length} learned
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {chapter.lessons.map((lesson) => {
                  const learned = completedSet.has(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onSelectLesson(lesson);
                      }}
                      className={`group rounded-xl border p-4 text-left flex flex-col justify-between gap-3 transition-all hover:-translate-y-0.5 ${
                        learned
                          ? 'bg-[#14B8A6]/10 border-[#14B8A6]/50 hover:border-[#14B8A6]'
                          : 'bg-[#1E232A] border-[#343D4B] hover:border-[#FF6B2B]'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <code
                            className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#262D37]"
                            style={{ color: learned ? '#14B8A6' : track.accent }}
                          >
                            {lesson.tagOrProperty}
                          </code>
                          {learned ? (
                            <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0" />
                          ) : (
                            <BookOpen className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#FF6B2B] shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {lesson.shortDesc}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
                        <span>Theory + Practice</span>
                        <span className="inline-flex items-center gap-1 text-slate-200 group-hover:text-white">
                          Open <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </section>
    </motion.main>
  );
}
