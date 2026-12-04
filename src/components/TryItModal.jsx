import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, RotateCcw, X } from 'lucide-react';
import SandboxFrame from './SandboxFrame';
import soundEngine from '../utils/soundEngine';

/**
 * 1-click "Try It Yourself »" split-screen live HTML/CSS sandbox modal.
 */
export default function TryItModal({
  isOpen,
  onClose,
  title,
  initialHtml,
  initialCss,
  initialJs = '',
}) {
  const [html, setHtml] = useState(initialHtml || '');
  const [css, setCss] = useState(initialCss || '');
  const [js, setJs] = useState(initialJs || '');
  const hasJs = Boolean(initialJs && initialJs.trim().length > 0);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleReset = () => {
    soundEngine.playClick();
    setHtml(initialHtml || '');
    setCss(initialCss || '');
    setJs(initialJs || '');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="w-full max-w-5xl rounded-2xl bg-[#262D37] border border-[#343D4B] shadow-arcade overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="px-5 py-3.5 border-b border-[#343D4B] bg-[#1E232A] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#FF6B2B]" />
                <h2 className="text-sm font-extrabold text-white">
                  Try It Yourself — {title}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#262D37] border border-[#343D4B] text-xs font-mono text-slate-300 hover:text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Example</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onClose();
                  }}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#262D37]"
                  aria-label="Close Try It Yourself"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-5 overflow-y-auto">
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#FF6B2B] mb-1">
                    HTML Editor
                  </label>
                  <textarea
                    value={html}
                    onChange={(e) => setHtml(e.target.value)}
                    spellCheck={false}
                    rows={7}
                    className="code-editor w-full p-3 rounded-xl bg-[#1E232A] border border-[#343D4B] text-xs text-slate-100 focus:outline-none focus:border-[#FF6B2B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#14B8A6] mb-1">
                    CSS Editor
                  </label>
                  <textarea
                    value={css}
                    onChange={(e) => setCss(e.target.value)}
                    spellCheck={false}
                    rows={hasJs ? 4 : 6}
                    className="code-editor w-full p-3 rounded-xl bg-[#1E232A] border border-[#343D4B] text-xs text-slate-100 focus:outline-none focus:border-[#14B8A6]"
                  />
                </div>
                {hasJs && (
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-amber-300 mb-1">
                      JavaScript Editor
                    </label>
                    <textarea
                      value={js}
                      onChange={(e) => setJs(e.target.value)}
                      spellCheck={false}
                      rows={5}
                      className="code-editor w-full p-3 rounded-xl bg-[#1E232A] border border-[#343D4B] text-xs text-amber-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-col space-y-2">
                <span className="text-[11px] font-mono uppercase text-[#14B8A6]">
                  Live Browser Output
                </span>
                <SandboxFrame
                  html={html}
                  css={css}
                  js={js}
                  enableJs={hasJs}
                  title="Try It Yourself Output"
                  heightClass="h-80 lg:h-full min-h-[260px]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
