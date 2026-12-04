import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Lightbulb,
  Play,
  Table2,
  Zap,
} from 'lucide-react';
import LessonInteractiveExplainer from '../components/LessonInteractiveExplainer';
import TryItModal from '../components/TryItModal';
import { getAdjacentLessons, getTrackById } from '../data/tracks';
import soundEngine from '../utils/soundEngine';

/**
 * Full W3Schools-style structured theory + interactive explainer + Try It Yourself
 * + Practice Challenge flow for a specific HTML5 tag or CSS3 property.
 */
export default function LessonView({
  lesson,
  isCompleted = false,
  onBackToTrack,
  onSelectLesson,
  onLaunchPractice,
}) {
  const [tryItOpen, setTryItOpen] = useState(false);

  if (!lesson) return null;
  const track = getTrackById(lesson.trackId);
  const { prev, next } = getAdjacentLessons(lesson.id);
  const { theory, challenge } = lesson;

  return (
    <motion.main
      key={lesson.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="relative z-10 max-w-5xl mx-auto px-6 py-8 space-y-6"
    >
      {/* Breadcrumb & Sequential Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onBackToTrack(lesson.trackId);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-medium text-slate-200 hover:border-slate-500 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{track?.title || 'Track'} Chapters</span>
          </button>

          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono">
              <span className="text-[#14B8A6] uppercase">
                Chapter {lesson.chapterNumber}: {lesson.chapterTitle}
              </span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#14B8A6]/15 text-[#14B8A6]">
                  <CheckCircle2 className="w-3 h-3" />
                  Learned
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
              {lesson.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {prev && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onSelectLesson(prev);
              }}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-mono text-slate-300 hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
          )}
          {next && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onSelectLesson(next);
              }}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-mono text-slate-300 hover:text-white"
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 1. What Is It & Why Use It + Real-World Analogy */}
      <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-6 shadow-arcade space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#FF6B2B]">
          <BookOpen className="w-4 h-4" />
          <span>What Is It &amp; Why Use It</span>
        </div>
        <p className="text-base text-slate-100 leading-relaxed">{theory.whatIsIt}</p>

        <div className="rounded-xl bg-[#1E232A] border border-[#14B8A6]/35 p-4 flex items-start gap-3">
          <Lightbulb className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            <span className="font-bold text-[#14B8A6] font-mono uppercase mr-2">
              Real-World Analogy:
            </span>
            {theory.analogy}
          </div>
        </div>
      </section>

      {/* 2. Interactive Visual & Animated Explainer */}
      <LessonInteractiveExplainer key={lesson.id} theory={theory} />

      {/* 3. Attributes & Values Table */}
      <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-6 shadow-arcade space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#14B8A6]">
          <Table2 className="w-4 h-4" />
          <span>Attributes &amp; Values Reference</span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#343D4B]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#1E232A] border-b border-[#343D4B] text-[11px] font-mono uppercase text-slate-400">
                <th className="py-2.5 px-4">Attribute / Value</th>
                <th className="py-2.5 px-4">What It Does</th>
                <th className="py-2.5 px-4">Example</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#343D4B]">
              {theory.attributesTable.map((row) => (
                <tr key={row.name} className="bg-[#262D37] hover:bg-[#1E232A]/60">
                  <td className="py-2.5 px-4 font-mono text-[#FF6B2B] font-semibold whitespace-nowrap">
                    {row.name}
                  </td>
                  <td className="py-2.5 px-4 text-slate-200">{row.description}</td>
                  <td className="py-2.5 px-4 font-mono text-[#14B8A6] text-xs">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Code Example Box + 1-Click "Try It Yourself »" */}
      <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-6 shadow-arcade space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-300">
            <Code2 className="w-4 h-4 text-[#FF6B2B]" />
            <span>Code Example</span>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setTryItOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#14B8A6] hover:bg-[#19cbb6] text-[#0f172a] font-bold text-xs shadow-tealGlow transition-all"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Try It Yourself »</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-3.5">
            <p className="text-[10px] font-mono uppercase text-[#FF6B2B] mb-2">HTML</p>
            <pre className="text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
              <code>{theory.codeExample.html}</code>
            </pre>
          </div>
          {theory.codeExample.css ? (
            <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-3.5">
              <p className="text-[10px] font-mono uppercase text-[#14B8A6] mb-2">CSS</p>
              <pre className="text-xs font-mono text-[#14B8A6] overflow-x-auto leading-relaxed">
                <code>{theory.codeExample.css}</code>
              </pre>
            </div>
          ) : null}
        </div>
      </section>

      {/* 5. Bottom Action Bar */}
      <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-arcade">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            if (challenge) onLaunchPractice(challenge);
          }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white font-bold text-sm shadow-orangeGlow transition-all"
        >
          <Zap className="w-4 h-4" />
          <span>Practice Challenge (+{challenge?.xpReward || 100} XP)</span>
        </button>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          {next ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onSelectLesson(next);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1E232A] hover:bg-[#181c22] border border-[#343D4B] hover:border-[#14B8A6] text-slate-100 font-semibold text-sm transition-all"
            >
              <span>Next: {next.tagOrProperty}</span>
              <ArrowRight className="w-4 h-4 text-[#14B8A6]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onBackToTrack(lesson.trackId);
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1E232A] border border-[#343D4B] text-slate-100 font-semibold text-sm"
            >
              <span>Complete Track Overview</span>
            </button>
          )}
        </div>
      </section>

      <TryItModal
        key={`try-${lesson.id}-${tryItOpen}`}
        isOpen={tryItOpen}
        onClose={() => setTryItOpen(false)}
        title={lesson.tagOrProperty}
        initialHtml={theory.codeExample.html}
        initialCss={theory.codeExample.css}
      />
    </motion.main>
  );
}
