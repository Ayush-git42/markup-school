import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Globe,
  Layers,
  Lightbulb,
  Menu,
  Play,
  Sparkles,
  Table2,
  X,
  Zap,
} from 'lucide-react';
import LessonInteractiveExplainer from '../components/LessonInteractiveExplainer';
import SandboxFrame from '../components/SandboxFrame';
import TryItModal from '../components/TryItModal';
import { getAdjacentLessons, getTrackById } from '../data/tracks';
import soundEngine from '../utils/soundEngine';

/**
 * W3Schools-grade structured interactive tutorial page:
 * Chapter Sidebar Navigator + Deep Browser Mechanics + Live Interactive Playground +
 * Progressive Multi-Examples (Copy + Try It Yourself ») + Full Reference Table + Graded Practice CTA.
 */
export default function LessonView({
  lesson,
  isCompleted = false,
  completedIds = [],
  onBackToTrack,
  onSelectLesson,
  onLaunchPractice,
}) {
  const [tryItPayload, setTryItPayload] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activePresetIdx, setActivePresetIdx] = useState(0);
  const [copiedIdx, setCopiedIdx] = useState(null);

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  if (!lesson) return null;
  const track = getTrackById(lesson.trackId);
  const { prev, next } = getAdjacentLessons(lesson.id);
  const { theory, challenge } = lesson;

  const paragraphs =
    Array.isArray(theory.deepTheory) && theory.deepTheory.length > 0
      ? theory.deepTheory
      : [theory.whatIsIt];

  const presets =
    Array.isArray(theory.playgroundPresets) && theory.playgroundPresets.length > 0
      ? theory.playgroundPresets
      : null;

  const activePreset = presets ? presets[activePresetIdx] || presets[0] : null;

  const examplesList =
    Array.isArray(theory.examples) && theory.examples.length > 0
      ? theory.examples
      : [
          {
            title: '1. Code Example',
            description: `Minimal live example demonstrating ${lesson.tagOrProperty}.`,
            html: theory.codeExample?.html || '',
            css: theory.codeExample?.css || '',
          },
        ];

  const richAttributes =
    Array.isArray(theory.attributes) && theory.attributes.length > 0
      ? theory.attributes
      : null;

  const handleCopyExample = async (ex, idx) => {
    soundEngine.playClick();
    const combined = ex.css
      ? `<!-- HTML -->\n${ex.html}\n\n/* CSS */\n${ex.css}`
      : ex.html;
    try {
      await navigator.clipboard.writeText(combined);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const renderChapterSidebar = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono uppercase tracking-wider text-[#14B8A6] font-bold">
          {track?.title} Chapters
        </span>
        <span className="text-[11px] font-mono text-slate-400">
          {track?.lessons.filter((l) => completedSet.has(l.id)).length}/{track?.lessons.length}
        </span>
      </div>

      <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
        {(track?.chapters || []).map((ch) => (
          <div key={ch.id} className="space-y-1.5">
            <p className="text-[11px] font-mono font-bold text-slate-400 uppercase px-1">
              Ch.{ch.number} · {ch.title}
            </p>
            <ul className="space-y-1">
              {ch.lessons.map((item) => {
                const active = item.id === lesson.id;
                const done = completedSet.has(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setActivePresetIdx(0);
                        setMobileNavOpen(false);
                        onSelectLesson(item);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left text-xs font-mono transition-colors ${
                        active
                          ? 'bg-[#FF6B2B] text-white font-bold shadow-orangeGlow'
                          : done
                            ? 'bg-[#14B8A6]/10 text-[#14B8A6] hover:bg-[#14B8A6]/20'
                            : 'bg-[#1E232A]/70 text-slate-300 hover:bg-[#1E232A] hover:text-white'
                      }`}
                    >
                      <span className="truncate">{item.tagOrProperty}</span>
                      {done && (
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            active ? 'text-white' : 'text-[#14B8A6]'
                          }`}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <motion.main
      key={lesson.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-7"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Left Chapter Sidebar Navigator */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-20 rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 shadow-arcade">
          {renderChapterSidebar()}
        </aside>

        {/* Main Tutorial Content Column */}
        <div className="lg:col-span-9 space-y-6">
          {/* Breadcrumb & Sequential Top Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setMobileNavOpen((o) => !o);
                }}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-mono text-[#14B8A6]"
              >
                {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                <span>Index</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onBackToTrack(lesson.trackId);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-medium text-slate-200 hover:border-slate-500 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{track?.title || 'Track'} Overview</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {prev && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActivePresetIdx(0);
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
                    setActivePresetIdx(0);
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

          {/* Mobile Chapter Drawer */}
          {mobileNavOpen && (
            <div className="lg:hidden rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 shadow-arcade">
              {renderChapterSidebar()}
            </div>
          )}

          {/* Title Header */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="text-[#14B8A6] uppercase">
                {track?.title} · Chapter {lesson.chapterNumber}: {lesson.chapterTitle}
              </span>
              {theory.defaultDisplay && (
                <span className="px-2 py-0.5 rounded bg-[#262D37] border border-[#343D4B] text-slate-300">
                  {theory.defaultDisplay}
                </span>
              )}
              {isCompleted && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#14B8A6]/15 text-[#14B8A6] border border-[#14B8A6]/40">
                  <CheckCircle2 className="w-3 h-3" />
                  Learned
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{lesson.title}</h1>
          </div>

          {/* Section 1: Comprehensive Overview & Browser Mechanics */}
          <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-6 shadow-arcade space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#FF6B2B]">
              <BookOpen className="w-4 h-4" />
              <span>Overview &amp; Browser Mechanics</span>
            </div>

            <div className="space-y-3 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
              {paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {Array.isArray(theory.keyTakeaways) && theory.keyTakeaways.length > 0 && (
              <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-4 space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#FF6B2B] font-bold">
                  Key Takeaways
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200">
                  {theory.keyTakeaways.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-xl bg-[#1E232A] border border-[#14B8A6]/35 p-4 flex items-start gap-3">
              <Lightbulb className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                <span className="font-bold text-[#14B8A6] font-mono uppercase mr-2">
                  Mental Analogy:
                </span>
                {theory.analogy}
              </div>
            </div>
          </section>

          {/* Section 2: Interactive Live Playground Widget */}
          {presets ? (
            <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-6 shadow-arcade space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#14B8A6]">
                  <Layers className="w-4 h-4" />
                  <span>Interactive Live Playground</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  Toggle presets to inspect live DOM &amp; code
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {presets.map((preset, idx) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActivePresetIdx(idx);
                    }}
                    className={`px-3 py-1.5 rounded-xl font-mono text-xs border transition-all ${
                      idx === activePresetIdx
                        ? 'bg-[#FF6B2B] border-[#FF6B2B] text-white shadow-orangeGlow'
                        : 'bg-[#1E232A] border-[#343D4B] text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {activePreset?.note && (
                <p className="text-xs text-slate-300 font-mono bg-[#1E232A] border border-[#343D4B] rounded-lg px-3 py-2">
                  {activePreset.note}
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-3.5 space-y-2">
                  <span className="text-[10px] font-mono uppercase text-[#FF6B2B]">
                    Live Source Code
                  </span>
                  <pre className="text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
                    <code>{activePreset?.html}</code>
                  </pre>
                  {activePreset?.css && (
                    <pre className="text-xs font-mono text-[#14B8A6] overflow-x-auto leading-relaxed pt-2 border-t border-[#343D4B]">
                      <code>{activePreset.css}</code>
                    </pre>
                  )}
                  {activePreset?.js && (
                    <pre className="text-xs font-mono text-amber-300 overflow-x-auto leading-relaxed pt-2 border-t border-[#343D4B]">
                      <code>{activePreset.js}</code>
                    </pre>
                  )}
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-[#14B8A6]">
                    Rendered Browser Output
                  </span>
                  <SandboxFrame
                    html={activePreset?.html || ''}
                    css={activePreset?.css || ''}
                    js={activePreset?.js || ''}
                    title={`${lesson.tagOrProperty} Playground`}
                    heightClass="h-44"
                  />
                </div>
              </div>
            </section>
          ) : (
            <LessonInteractiveExplainer key={lesson.id} theory={theory} />
          )}

          {/* Section 3: Multiple Progressive Code Examples */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-300">
              <Code2 className="w-4 h-4 text-[#FF6B2B]" />
              <span>Progressive Examples ({examplesList.length})</span>
            </div>

            <div className="space-y-4">
              {examplesList.map((ex, idx) => (
                <div
                  key={ex.title || idx}
                  className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 shadow-arcade space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-sm font-extrabold text-white">{ex.title}</h2>
                      {ex.description && (
                        <p className="text-xs text-slate-400 mt-0.5">{ex.description}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyExample(ex, idx)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E232A] border border-[#343D4B] hover:border-slate-500 text-xs font-mono text-slate-200 transition-colors"
                      >
                        {copiedIdx === idx ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#14B8A6]" />
                            <span className="text-[#14B8A6]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setTryItPayload({
                            title: `${lesson.tagOrProperty} — ${ex.title}`,
                            html: ex.html,
                            css: ex.css || '',
                            js: ex.js || '',
                          });
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white font-bold text-xs shadow-orangeGlow transition-all"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Try It Yourself »</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-3.5">
                      <p className="text-[10px] font-mono uppercase text-[#FF6B2B] mb-1.5">
                        HTML
                      </p>
                      <pre className="text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
                        <code>{ex.html}</code>
                      </pre>
                    </div>
                    {ex.css ? (
                      <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-3.5">
                        <p className="text-[10px] font-mono uppercase text-[#14B8A6] mb-1.5">
                          CSS
                        </p>
                        <pre className="text-xs font-mono text-[#14B8A6] overflow-x-auto leading-relaxed">
                          <code>{ex.css}</code>
                        </pre>
                      </div>
                    ) : null}
                  </div>
                  {ex.js ? (
                    <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-3.5">
                      <p className="text-[10px] font-mono uppercase text-amber-300 mb-1.5">
                        JavaScript
                      </p>
                      <pre className="text-xs font-mono text-amber-200 overflow-x-auto leading-relaxed">
                        <code>{ex.js}</code>
                      </pre>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: Complete Attribute / Value Reference Table */}
          <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-6 shadow-arcade space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#14B8A6]">
              <Table2 className="w-4 h-4" />
              <span>Attribute &amp; Value Reference</span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#343D4B]">
              {richAttributes ? (
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#1E232A] border-b border-[#343D4B] text-[11px] font-mono uppercase text-slate-400">
                      <th className="py-2.5 px-4">Attribute / Value</th>
                      <th className="py-2.5 px-4">Accepted Inputs</th>
                      <th className="py-2.5 px-4">Default</th>
                      <th className="py-2.5 px-4">Practical Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#343D4B]">
                    {richAttributes.map((row) => (
                      <tr key={row.name} className="bg-[#262D37] hover:bg-[#1E232A]/60">
                        <td className="py-2.5 px-4 font-mono text-[#FF6B2B] font-semibold whitespace-nowrap">
                          {row.name}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-[#14B8A6] text-xs">
                          {row.values}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-slate-300 text-xs">
                          {row.defaultVal}
                        </td>
                        <td className="py-2.5 px-4 text-slate-200">{row.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#1E232A] border-b border-[#343D4B] text-[11px] font-mono uppercase text-slate-400">
                      <th className="py-2.5 px-4">Attribute / Value</th>
                      <th className="py-2.5 px-4">What It Does</th>
                      <th className="py-2.5 px-4">Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#343D4B]">
                    {(theory.attributesTable || []).map((row) => (
                      <tr key={row.name} className="bg-[#262D37] hover:bg-[#1E232A]/60">
                        <td className="py-2.5 px-4 font-mono text-[#FF6B2B] font-semibold whitespace-nowrap">
                          {row.name}
                        </td>
                        <td className="py-2.5 px-4 text-slate-200">{row.description}</td>
                        <td className="py-2.5 px-4 font-mono text-[#14B8A6] text-xs">
                          {row.example}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>

          {/* Section 5: Browser Support & Pro Tips Callout + Practice / Next CTA */}
          <section className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 shadow-arcade space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-4 flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                <div className="text-xs text-slate-200 leading-relaxed">
                  <strong className="text-[#14B8A6] font-mono uppercase block mb-0.5">
                    Browser Support
                  </strong>
                  {theory.browserSupport?.support ||
                    'Supported in all modern evergreen browsers (Chrome, Safari, Firefox, Edge).'}
                </div>
              </div>

              <div className="rounded-xl bg-[#1E232A] border border-[#FF6B2B]/30 p-4 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#FF6B2B] shrink-0 mt-0.5" />
                <div className="text-xs text-slate-200 leading-relaxed">
                  <strong className="text-[#FF6B2B] font-mono uppercase block mb-0.5">
                    Pro Tip
                  </strong>
                  {theory.browserSupport?.proTip ||
                    'Experiment with variations in Try It Yourself, then verify your mastery in the graded sandbox challenge below.'}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[#343D4B]">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  if (challenge) onLaunchPractice(challenge);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white font-bold text-sm shadow-orangeGlow transition-all"
              >
                <Zap className="w-4 h-4" />
                <span>
                  Launch Graded Practice Challenge (+{challenge?.xpReward || 100} XP)
                </span>
              </button>

              {next ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActivePresetIdx(0);
                    onSelectLesson(next);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1E232A] hover:bg-[#181c22] border border-[#343D4B] hover:border-[#14B8A6] text-slate-100 font-semibold text-sm transition-all"
                >
                  <span>Next Lesson: {next.tagOrProperty}</span>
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
        </div>
      </div>

      <TryItModal
        key={tryItPayload?.title || 'try-modal'}
        isOpen={Boolean(tryItPayload)}
        onClose={() => setTryItPayload(null)}
        title={tryItPayload?.title || lesson.tagOrProperty}
        initialHtml={tryItPayload?.html || ''}
        initialCss={tryItPayload?.css || ''}
        initialJs={tryItPayload?.js || ''}
      />
    </motion.main>
  );
}
