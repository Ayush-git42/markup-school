import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, Copy, Plus, Minus } from 'lucide-react';
import soundEngine from '../../utils/soundEngine';

const DIRECTIONS = ['row', 'row-reverse', 'column', 'column-reverse'];
const JUSTIFY_OPTIONS = [
  'flex-start',
  'center',
  'flex-end',
  'space-between',
  'space-around',
  'space-evenly',
];
const ALIGN_OPTIONS = ['stretch', 'flex-start', 'center', 'flex-end', 'baseline'];
const WRAP_OPTIONS = ['nowrap', 'wrap', 'wrap-reverse'];

export default function FlexboxVisualizer() {
  const [flexDirection, setFlexDirection] = useState('row');
  const [justifyContent, setJustifyContent] = useState('space-between');
  const [alignItems, setAlignItems] = useState('center');
  const [flexWrap, setFlexWrap] = useState('nowrap');
  const [gap, setGap] = useState(12);
  const [itemCount, setItemCount] = useState(4);
  const [copied, setCopied] = useState(false);

  const isRow = flexDirection.startsWith('row');
  const isReverse = flexDirection.endsWith('reverse');

  const generatedCss = `.flex-container {\n  display: flex;\n  flex-direction: ${flexDirection};\n  justify-content: ${justifyContent};\n  align-items: ${alignItems};\n  flex-wrap: ${flexWrap};\n  gap: ${gap}px;\n}`;

  const handleCopy = async () => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(generatedCss);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* Left Controls */}
      <div className="lg:col-span-5 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-white">
              Flexbox Axis &amp; Alignment
            </h3>
            <p className="text-xs text-slate-400">
              Toggle container properties and watch the main &amp; cross axes flip live.
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setItemCount((c) => Math.max(2, c - 1));
              }}
              className="p-1.5 rounded-lg bg-[#1E232A] border border-[#343D4B] text-slate-300 hover:text-white"
              title="Remove Flex Item"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-xs font-mono text-white">{itemCount} items</span>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setItemCount((c) => Math.min(8, c + 1));
              }}
              className="p-1.5 rounded-lg bg-[#1E232A] border border-[#343D4B] text-slate-300 hover:text-white"
              title="Add Flex Item"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="space-y-3 text-xs font-mono">
          <div>
            <span className="block text-[11px] text-slate-400 mb-1.5">flex-direction</span>
            <div className="grid grid-cols-2 gap-1.5">
              {DIRECTIONS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setFlexDirection(val);
                  }}
                  className={`px-2.5 py-2 rounded-lg border text-left transition-colors ${
                    flexDirection === val
                      ? 'bg-[#FF6B2B]/15 border-[#FF6B2B] text-[#FF6B2B] font-bold'
                      : 'bg-[#1E232A] border-[#343D4B] text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-[11px] text-slate-400 mb-1.5">justify-content (Main Axis)</span>
            <div className="grid grid-cols-2 gap-1.5">
              {JUSTIFY_OPTIONS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setJustifyContent(val);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg border text-left transition-colors ${
                    justifyContent === val
                      ? 'bg-[#FF6B2B]/15 border-[#FF6B2B] text-white font-bold'
                      : 'bg-[#1E232A] border-[#343D4B] text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-[11px] text-slate-400 mb-1.5">align-items (Cross Axis)</span>
            <div className="flex flex-wrap gap-1.5">
              {ALIGN_OPTIONS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setAlignItems(val);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg border transition-colors ${
                    alignItems === val
                      ? 'bg-[#14B8A6]/15 border-[#14B8A6] text-[#14B8A6] font-bold'
                      : 'bg-[#1E232A] border-[#343D4B] text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <span className="block text-[11px] text-slate-400 mb-1.5">flex-wrap</span>
              <div className="flex flex-wrap gap-1">
                {WRAP_OPTIONS.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setFlexWrap(val);
                    }}
                    className={`px-2 py-1 rounded-md border text-[11px] ${
                      flexWrap === val
                        ? 'bg-[#14B8A6]/15 border-[#14B8A6] text-[#14B8A6] font-bold'
                        : 'bg-[#1E232A] border-[#343D4B] text-slate-300'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                <span>gap</span>
                <span className="text-white font-bold">{gap}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={32}
                value={gap}
                onChange={(e) => setGap(Number(e.target.value))}
                className="w-full accent-[#FF6B2B]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right Stage + Generated CSS */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="flex-1 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 flex flex-col justify-between gap-3">
          {/* Axis Legend */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FF6B2B]/15 border border-[#FF6B2B]/40 text-[#FF6B2B]">
              {isRow ? (
                isReverse ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />
              ) : isReverse ? (
                <ArrowUp className="w-3.5 h-3.5" />
              ) : (
                <ArrowDown className="w-3.5 h-3.5" />
              )}
              <span>
                Main Axis ({isRow ? (isReverse ? 'Right → Left' : 'Left → Right') : isReverse ? 'Bottom → Top' : 'Top → Bottom'})
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#14B8A6]/15 border border-[#14B8A6]/40 text-[#14B8A6]">
              {isRow ? <ArrowDown className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
              <span>Cross Axis ({isRow ? 'Top → Bottom' : 'Left → Right'})</span>
            </div>
          </div>

          {/* Live Flex Canvas with Overlaid Axis Guides */}
          <div className="relative rounded-xl bg-[#14181f] border border-[#343D4B] p-4 min-h-[250px] overflow-hidden flex flex-col">
            {/* Axis Guide Lines */}
            <div
              className={`pointer-events-none absolute opacity-30 border-[#FF6B2B] ${
                isRow
                  ? 'left-4 right-4 top-1/2 border-t-2 border-dashed'
                  : 'top-4 bottom-4 left-1/2 border-l-2 border-dashed'
              }`}
            />
            <div
              className={`pointer-events-none absolute opacity-25 border-[#14B8A6] ${
                isRow
                  ? 'top-4 bottom-4 left-1/2 border-l border-dotted'
                  : 'left-4 right-4 top-1/2 border-t border-dotted'
              }`}
            />

            <div
              className="relative z-10 flex-1 w-full min-h-[218px]"
              style={{
                display: 'flex',
                flexDirection,
                justifyContent,
                alignItems,
                flexWrap,
                gap: `${gap}px`,
              }}
            >
              {Array.from({ length: itemCount }).map((_, idx) => {
                const isBaselineTall = alignItems === 'baseline' && idx === 1;
                return (
                  <motion.div
                    layout
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    key={idx}
                    className={`rounded-xl border-2 px-4 py-3 font-mono font-extrabold text-sm flex items-center justify-center shadow-lg ${
                      idx === 0
                        ? 'bg-[#FF6B2B] border-[#fdba74] text-white'
                        : idx === 1
                        ? 'bg-[#14B8A6] border-[#99f6e4] text-[#0f172a]'
                        : 'bg-[#262D37] border-[#475569] text-slate-100'
                    }`}
                    style={{
                      minWidth: 58,
                      minHeight: isBaselineTall ? 84 : 54,
                      fontSize: isBaselineTall ? '22px' : '14px',
                    }}
                  >
                    #{idx + 1}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyable CSS Output */}
        <div className="rounded-2xl bg-[#181c22] border border-[#343D4B] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Generated CSS
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#262D37] border border-[#343D4B] hover:border-[#14B8A6] text-xs font-mono text-[#14B8A6]"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy CSS'}</span>
            </button>
          </div>
          <pre className="text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
            {generatedCss}
          </pre>
        </div>
      </div>
    </div>
  );
}
