import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import soundEngine from '../../utils/soundEngine';

const FR_OPTIONS = ['0.5fr', '1fr', '1.5fr', '2fr', '3fr'];

export default function GridVisualizer() {
  const [colWeights, setColWeights] = useState(['1fr', '2fr', '1fr']);
  const [rows, setRows] = useState(2);
  const [colGap, setColGap] = useState(12);
  const [rowGap, setRowGap] = useState(12);
  const [featuredColSpan, setFeaturedColSpan] = useState(1);
  const [featuredRowSpan, setFeaturedRowSpan] = useState(1);
  const [copied, setCopied] = useState(false);

  const cols = colWeights.length;
  const totalCells = Math.max(cols * rows, featuredColSpan * featuredRowSpan + 2);
  const templateCols = colWeights.join(' ');
  const templateRows = `repeat(${rows}, minmax(64px, 1fr))`;

  const handleSetColCount = (nextCount) => {
    soundEngine.playClick();
    setColWeights((prev) => {
      if (nextCount > prev.length) {
        return [...prev, ...Array(nextCount - prev.length).fill('1fr')];
      }
      return prev.slice(0, nextCount);
    });
    setFeaturedColSpan((s) => Math.min(s, nextCount));
  };

  const generatedCss = `.grid-container {\n  display: grid;\n  grid-template-columns: ${templateCols};\n  grid-template-rows: ${templateRows};\n  column-gap: ${colGap}px;\n  row-gap: ${rowGap}px;\n}\n\n.featured-tile {\n  grid-column: span ${featuredColSpan};\n  grid-row: span ${featuredRowSpan};\n}`;

  const handleCopy = async () => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(generatedCss);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* Left Controls */}
      <div className="lg:col-span-5 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 space-y-4">
        <div>
          <h3 className="text-base font-extrabold text-white">
            CSS Grid Track &amp; Span Studio
          </h3>
          <p className="text-xs text-slate-400">
            Configure column fr ratios, row counts, gaps, and span the highlighted orange tile.
          </p>
        </div>

        <div className="space-y-3.5 text-xs font-mono">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>Columns</span>
                <span className="text-white font-bold">{cols}</span>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => handleSetColCount(n)}
                    className={`flex-1 py-1.5 rounded-lg border ${
                      cols === n
                        ? 'bg-[#14B8A6]/15 border-[#14B8A6] text-[#14B8A6] font-bold'
                        : 'bg-[#1E232A] border-[#343D4B] text-slate-300'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>Rows</span>
                <span className="text-white font-bold">{rows}</span>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setRows(n);
                      setFeaturedRowSpan((s) => Math.min(s, n));
                    }}
                    className={`flex-1 py-1.5 rounded-lg border ${
                      rows === n
                        ? 'bg-[#14B8A6]/15 border-[#14B8A6] text-[#14B8A6] font-bold'
                        : 'bg-[#1E232A] border-[#343D4B] text-slate-300'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Individual Column Track Ratios */}
          <div className="space-y-2">
            <span className="block text-[11px] text-slate-400">
              Column Track Ratios (grid-template-columns)
            </span>
            <div className="space-y-1.5">
              {colWeights.map((weight, colIdx) => (
                <div
                  key={colIdx}
                  className="flex items-center justify-between gap-2 bg-[#1E232A] border border-[#343D4B] rounded-xl px-3 py-1.5"
                >
                  <span className="text-[11px] text-slate-300">Col {colIdx + 1}</span>
                  <div className="flex gap-1">
                    {FR_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setColWeights((prev) =>
                            prev.map((w, i) => (i === colIdx ? opt : w))
                          );
                        }}
                        className={`px-2 py-0.5 rounded text-[11px] border ${
                          weight === opt
                            ? 'bg-[#FF6B2B] border-[#FF6B2B] text-white font-bold'
                            : 'bg-[#181c22] border-[#343D4B] text-slate-400 hover:text-white'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gap Sliders */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>column-gap</span>
                <span className="text-white font-bold">{colGap}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={28}
                value={colGap}
                onChange={(e) => setColGap(Number(e.target.value))}
                className="w-full accent-[#14B8A6]"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>row-gap</span>
                <span className="text-white font-bold">{rowGap}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={28}
                value={rowGap}
                onChange={(e) => setRowGap(Number(e.target.value))}
                className="w-full accent-[#14B8A6]"
              />
            </div>
          </div>

          {/* Featured Tile Span */}
          <div className="rounded-xl bg-[#1E232A] border border-[#FF6B2B]/40 p-3 space-y-2">
            <span className="block text-[11px] font-bold text-[#FF6B2B]">
              Featured Tile #1 Span
            </span>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>col span</span>
                  <span className="text-white">{featuredColSpan}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={cols}
                  value={featuredColSpan}
                  onChange={(e) => setFeaturedColSpan(Number(e.target.value))}
                  className="w-full accent-[#FF6B2B]"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>row span</span>
                  <span className="text-white">{featuredRowSpan}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={rows}
                  value={featuredRowSpan}
                  onChange={(e) => setFeaturedRowSpan(Number(e.target.value))}
                  className="w-full accent-[#FF6B2B]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Stage + Generated CSS */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="flex-1 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 space-y-3">
          {/* Column Header Guides matching track template */}
          <div
            className="grid px-1 text-center text-[11px] font-mono text-[#14B8A6]"
            style={{
              gridTemplateColumns: templateCols,
              columnGap: `${colGap}px`,
            }}
          >
            {colWeights.map((w, idx) => (
              <div
                key={idx}
                className="py-1 rounded-md bg-[#14B8A6]/10 border border-[#14B8A6]/30 font-bold"
              >
                Col {idx + 1}: {w}
              </div>
            ))}
          </div>

          <div
            className="rounded-xl bg-[#14181f] border border-[#343D4B] p-4 min-h-[245px]"
            style={{
              display: 'grid',
              gridTemplateColumns: templateCols,
              gridTemplateRows: templateRows,
              columnGap: `${colGap}px`,
              rowGap: `${rowGap}px`,
            }}
          >
            {Array.from({ length: totalCells }).map((_, idx) => {
              const isFeatured = idx === 0;
              return (
                <div
                  key={idx}
                  style={
                    isFeatured
                      ? {
                          gridColumn: `span ${featuredColSpan}`,
                          gridRow: `span ${featuredRowSpan}`,
                        }
                      : undefined
                  }
                  className={`rounded-xl border-2 p-3 font-mono font-bold text-xs flex flex-col items-center justify-center transition-all ${
                    isFeatured
                      ? 'bg-[#FF6B2B]/20 border-[#FF6B2B] text-white shadow-[0_0_20px_rgba(255,107,43,0.25)]'
                      : 'bg-[#262D37] border-[#343D4B] text-slate-300'
                  }`}
                >
                  <span>{isFeatured ? 'Featured #1' : `Cell #${idx + 1}`}</span>
                  {isFeatured && (
                    <span className="text-[10px] text-[#FF6B2B] mt-0.5">
                      span {featuredColSpan} × {featuredRowSpan}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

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
