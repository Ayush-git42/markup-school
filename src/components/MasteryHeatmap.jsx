import React from 'react';
import { TRACKS, ALL_TRACK_LESSONS } from '../data/tracks';
import soundEngine from '../utils/soundEngine';

/**
 * Skill Mastery Heatmap grouped by HTML5 & CSS3 chapters.
 * Strictly zero-demo-data: every unpracticed tile renders Red until completed in Firestore.
 */
export default function MasteryHeatmap({
  completedChallenges = [],
  onSelectLesson = null,
}) {
  const completedSet = new Set(completedChallenges);
  const unlockedTracks = TRACKS.filter((t) => !t.locked);
  const totalCount = ALL_TRACK_LESSONS.length;
  const masteredCount = ALL_TRACK_LESSONS.filter((l) =>
    completedSet.has(l.id)
  ).length;

  return (
    <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 shadow-arcade space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-white">
            Skill Mastery Heatmap ({totalCount} Tags &amp; Properties)
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Click any tile to jump directly to its theory &amp; sandbox drill.
          </p>
        </div>

        <div className="flex items-center gap-4 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-red-300">
            <span className="w-3 h-3 rounded bg-red-500/30 border border-red-500/60" />
            Unpracticed ({totalCount - masteredCount})
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#14B8A6]">
            <span className="w-3 h-3 rounded bg-[#14B8A6]/35 border border-[#14B8A6]" />
            Mastered ({masteredCount})
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {unlockedTracks.map((track) => (
          <div key={track.id} className="space-y-2.5">
            <p
              className="text-xs font-mono font-bold uppercase tracking-wider"
              style={{ color: track.accent }}
            >
              {track.title} ({track.lessons.filter((l) => completedSet.has(l.id)).length}/
              {track.lessons.length})
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {track.chapters.map((ch) => (
                <div
                  key={ch.id}
                  className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-3 space-y-2"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-300 font-semibold truncate">
                      Ch.{ch.number} {ch.title}
                    </span>
                    <span className="text-slate-400">
                      {ch.lessons.filter((l) => completedSet.has(l.id)).length}/
                      {ch.lessons.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {ch.lessons.map((lesson) => {
                      const mastered = completedSet.has(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          title={`${lesson.tagOrProperty} (${
                            mastered ? 'Mastered' : 'Unpracticed'
                          })`}
                          onClick={() => {
                            if (!onSelectLesson) return;
                            soundEngine.playClick();
                            onSelectLesson(lesson);
                          }}
                          className={`px-2 py-1 rounded-lg border font-mono text-[10px] font-bold transition-transform hover:scale-105 ${
                            mastered
                              ? 'bg-[#14B8A6]/25 border-[#14B8A6] text-[#14B8A6]'
                              : 'bg-red-500/15 border-red-500/40 text-red-300 hover:border-[#FF6B2B]'
                          }`}
                        >
                          {lesson.tagOrProperty}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
