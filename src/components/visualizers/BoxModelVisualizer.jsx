import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import soundEngine from '../../utils/soundEngine';

export default function BoxModelVisualizer() {
  const [width, setWidth] = useState(220);
  const [padding, setPadding] = useState(20);
  const [border, setBorder] = useState(6);
  const [margin, setMargin] = useState(18);
  const [boxSizing, setBoxSizing] = useState('border-box');
  const [copied, setCopied] = useState(false);

  const renderedBoxWidth =
    boxSizing === 'border-box' ? width : width + padding * 2 + border * 2;
  const contentAreaWidth =
    boxSizing === 'border-box'
      ? Math.max(0, width - padding * 2 - border * 2)
      : width;
  const outerFootprintWidth = renderedBoxWidth + margin * 2;

  const generatedCss = `.card {\n  box-sizing: ${boxSizing};\n  width: ${width}px;\n  padding: ${padding}px;\n  border: ${border}px solid #FF6B2B;\n  margin: ${margin}px;\n}`;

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
      {/* Left Sliders */}
      <div className="lg:col-span-5 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 space-y-4">
        <div>
          <h3 className="text-base font-extrabold text-white">CSS Box Model Inspector</h3>
          <p className="text-xs text-slate-400">
            Drag each layer slider and compare <code className="text-[#14B8A6]">content-box</code> vs <code className="text-[#FF6B2B]">border-box</code> width math.
          </p>
        </div>

        <div className="space-y-3.5 text-xs font-mono">
          <div>
            <span className="block text-[11px] text-slate-400 mb-1.5">box-sizing</span>
            <div className="grid grid-cols-2 gap-2">
              {['border-box', 'content-box'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setBoxSizing(mode);
                  }}
                  className={`px-3 py-2 rounded-xl border font-bold transition-colors ${
                    boxSizing === mode
                      ? mode === 'border-box'
                        ? 'bg-[#FF6B2B]/15 border-[#FF6B2B] text-[#FF6B2B]'
                        : 'bg-[#14B8A6]/15 border-[#14B8A6] text-[#14B8A6]'
                      : 'bg-[#1E232A] border-[#343D4B] text-slate-300'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] text-slate-300 mb-1">
              <span>width</span>
              <span className="text-white font-bold">{width}px</span>
            </div>
            <input
              type="range"
              min={140}
              max={300}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="w-full accent-slate-200"
            />
          </div>

          <div>
            <div className="flex justify-between text-[11px] text-[#14B8A6] mb-1">
              <span>padding (inner cushion)</span>
              <span className="font-bold">{padding}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={36}
              value={padding}
              onChange={(e) => setPadding(Number(e.target.value))}
              className="w-full accent-[#14B8A6]"
            />
          </div>

          <div>
            <div className="flex justify-between text-[11px] text-[#FF6B2B] mb-1">
              <span>border (frame thickness)</span>
              <span className="font-bold">{border}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={20}
              value={border}
              onChange={(e) => setBorder(Number(e.target.value))}
              className="w-full accent-[#FF6B2B]"
            />
          </div>

          <div>
            <div className="flex justify-between text-[11px] text-amber-300 mb-1">
              <span>margin (outer gap)</span>
              <span className="font-bold">{margin}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={36}
              value={margin}
              onChange={(e) => setMargin(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>
        </div>

        {/* Computed Dimension Summary */}
        <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-3.5 space-y-1.5 text-xs font-mono">
          <div className="flex justify-between">
            <span className="text-slate-400">Rendered Border-Box Width:</span>
            <span className="text-white font-bold">{renderedBoxWidth}px</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Inner Content Width:</span>
            <span className="text-[#14B8A6] font-bold">{contentAreaWidth}px</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Total Margin Footprint:</span>
            <span className="text-amber-300 font-bold">{outerFootprintWidth}px</span>
          </div>
        </div>
      </div>

      {/* Right Interactive Concentric Diagram + CSS */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="flex-1 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 flex items-center justify-center overflow-auto min-h-[290px]">
          {/* Margin Layer */}
          <div
            className="relative rounded-2xl border border-dashed border-amber-400/70 bg-amber-400/10 flex items-center justify-center transition-all"
            style={{ padding: `${margin}px` }}
          >
            <span className="absolute top-1 left-2.5 text-[10px] font-mono text-amber-300">
              margin: {margin}px
            </span>

            {/* Border + Padding + Content Box */}
            <div
              className="relative rounded-xl bg-[#14B8A6]/18 flex items-center justify-center transition-all"
              style={{
                boxSizing,
                width: `${width}px`,
                padding: `${padding}px`,
                border: `${border}px solid #FF6B2B`,
              }}
            >
              <span className="w-full rounded-lg bg-[#181c22] border border-[#343D4B] py-6 px-3 text-center font-mono text-xs text-white block">
                Content ({contentAreaWidth}px)
              </span>
            </div>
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
