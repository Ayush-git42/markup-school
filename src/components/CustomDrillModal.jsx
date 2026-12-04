import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Loader2, Sparkles, Wand2, X } from 'lucide-react';
import { generateCustomDrill, isGeminiConfigured } from '../services/geminiCoach';
import soundEngine from '../utils/soundEngine';

const SUGGESTED_TOPICS = [
  'aspect-ratio',
  'backdrop-filter',
  'place-items',
  'clamp()',
  'object-fit: cover',
  '<details> & <summary>',
];

export default function CustomDrillModal({ isOpen, onClose, onLaunchDrill }) {
  const [topic, setTopic] = useState('');
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleGenerate = async (e) => {
    e?.preventDefault?.();
    if (!topic.trim() || generating) return;
    soundEngine.playClick();
    setGenerating(true);
    setError('');

    try {
      const customChallenge = await generateCustomDrill(topic);
      soundEngine.playSuccess();
      onLaunchDrill(customChallenge);
      setTopic('');
      onClose();
    } catch (err) {
      soundEngine.playError();
      setError(err?.message || 'Failed to generate custom drill.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-lg rounded-2xl bg-[#262D37] border border-[#343D4B] p-6 shadow-arcade space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-[#14B8A6]/15 border border-[#14B8A6]/35 text-[#14B8A6]">
                  <Wand2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-white">Custom AI Property Drill</h2>
                  <p className="text-xs text-slate-400">
                    Powered by <span className="text-[#14B8A6] font-mono">gemini-2.5-flash</span> ·
                    +150 Bonus XP
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#1E232A]"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!isGeminiConfigured() && (
              <div className="rounded-xl bg-[#FF6B2B]/10 border border-[#FF6B2B]/35 p-3 text-xs text-orange-200">
                Add <code className="text-white">VITE_GEMINI_API_KEY</code> to your local{' '}
                <code className="text-white">.env</code> file to enable custom drill synthesis.
              </div>
            )}

            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  HTML5 Tag or CSS3 Property
                </label>
                <input
                  type="text"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. aspect-ratio, backdrop-filter, clamp()"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1E232A] border border-[#343D4B] text-sm font-mono text-white placeholder-slate-500 focus:outline-none focus:border-[#14B8A6]"
                />
              </div>

              {/* Quick Topic Pills */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Quick Ideas
                </span>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_TOPICS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setTopic(item);
                        setError('');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#1E232A] border border-[#343D4B] hover:border-[#14B8A6] text-xs font-mono text-slate-200 transition-colors"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div className="rounded-xl bg-red-500/10 border border-red-500/35 p-3 flex items-start gap-2 text-xs text-red-200">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={generating || !topic.trim()}
                className="w-full py-3 px-4 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-orangeGlow transition-all disabled:opacity-50"
              >
                {generating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Synthesizing Sandbox Drill...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate &amp; Launch Drill</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
