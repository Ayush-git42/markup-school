import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Bot, RefreshCw, Sparkles, X } from 'lucide-react';
import { explainCssBreak, isGeminiConfigured } from '../services/geminiCoach';
import soundEngine from '../utils/soundEngine';

/**
 * Socratic Gemini 2.5 Flash Coach drawer for ChallengeArena.
 */
export default function AiCoachDrawer({
  isOpen,
  onClose,
  challenge,
  snapshot,
  autoRequestSignal,
}) {
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [error, setError] = useState('');

  const runCoach = async () => {
    if (!challenge) return;
    setLoading(true);
    setError('');

    try {
      const reply = await explainCssBreak({
        challenge,
        userHtml: snapshot?.html ?? challenge.starterHtml,
        userCss: snapshot?.css ?? challenge.starterCss,
        evalReport: snapshot?.evalReport,
      });
      soundEngine.playCombo(1);
      setExplanation(reply);
    } catch (err) {
      soundEngine.playError();
      setError(err?.message || 'Unable to reach Gemini AI Coach.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && autoRequestSignal > 0) {
      runCoach();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, autoRequestSignal]);

  useEffect(() => {
    setExplanation('');
    setError('');
  }, [challenge?.id]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const failingCount = (snapshot?.evalReport?.results || []).filter((r) => !r.passed).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl bg-[#262D37] border border-[#FF6B2B]/50 p-5 shadow-orangeGlow space-y-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#FF6B2B]/15 border border-[#FF6B2B]/35 text-[#FF6B2B]">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-extrabold text-white">
                    Gemini AI Coach · Why Did My CSS Break?
                  </h3>
                  <span className="px-2 py-0.5 rounded bg-[#14B8A6]/15 text-[#14B8A6] text-[10px] font-mono">
                    gemini-2.5-flash
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Socratic diagnosis from your live sandbox ({failingCount} failing check
                  {failingCount === 1 ? '' : 's'}) — hints only, no spoilers.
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
              aria-label="Close AI Coach"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {!isGeminiConfigured() && (
            <div className="rounded-xl bg-[#FF6B2B]/10 border border-[#FF6B2B]/35 p-3.5 text-xs text-orange-200">
              Add <code className="text-white">VITE_GEMINI_API_KEY</code> to your local{' '}
              <code className="text-white">.env</code> file to enable live AI diagnostics.
            </div>
          )}

          {loading ? (
            <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-4 space-y-2.5 animate-pulse">
              <div className="h-3 w-2/3 rounded bg-[#343D4B]" />
              <div className="h-3 w-full rounded bg-[#343D4B]" />
              <div className="h-3 w-5/6 rounded bg-[#343D4B]" />
            </div>
          ) : error ? (
            <div className="rounded-xl bg-red-500/10 border border-red-500/35 p-3.5 flex items-start gap-2.5 text-xs text-red-200">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          ) : explanation ? (
            <div className="rounded-xl bg-[#1E232A] border border-[#14B8A6]/40 p-4 text-sm text-slate-100 leading-relaxed">
              {explanation}
            </div>
          ) : (
            <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-4 text-xs text-slate-300">
              Click <strong>Analyze Current Code</strong> below to inspect your failing
              computed-style assertions with Gemini.
            </div>
          )}

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                soundEngine.playClick();
                runCoach();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white text-xs font-semibold transition-all disabled:opacity-50"
            >
              {loading ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              <span>
                {loading
                  ? 'Inspecting Computed Styles...'
                  : explanation
                    ? 'Re-Analyze Current Code'
                    : 'Analyze Current Code'}
              </span>
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
