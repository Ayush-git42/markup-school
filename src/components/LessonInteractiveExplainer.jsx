import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye, Layers, Play, Sparkles } from 'lucide-react';
import soundEngine from '../utils/soundEngine';

function PillBar({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onChange(opt.value);
            }}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs border transition-all ${
              active
                ? 'bg-[#FF6B2B] border-[#FF6B2B] text-white shadow-orangeGlow'
                : 'bg-[#1E232A] border-[#343D4B] text-slate-300 hover:border-slate-500'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export default function LessonInteractiveExplainer({ theory }) {
  const type = theory?.explainerType || 'skeleton-tree';
  const props = theory?.explainerProps || {};

  // Shared interactive states per widget type
  const [skeletonFocus, setSkeletonFocus] = useState(props.highlight || 'html');
  const [tabMode, setTabMode] = useState('blank');
  const [imgState, setImgState] = useState('fixed');
  const [textMode, setTextMode] = useState(props.mode || 'headings');
  const [listMode, setListMode] = useState(props.mode === 'list-type' ? 'ol' : 'th');
  const [formFocus, setFormFocus] = useState(false);
  const [boxMode, setBoxMode] = useState('border-box');
  const [posMode, setPosMode] = useState(props.mode === 'z-index' ? 'z10' : 'relative');
  const [flexMode, setFlexMode] = useState(
    props.mode === 'justify' ? 'space-between' : props.mode === 'align' ? 'center' : 'row'
  );
  const [gridMode, setGridMode] = useState(
    props.mode === 'fr' ? '1fr 2fr' : props.mode === 'bento' ? 'span2' : '3col'
  );
  const [motionPlaying, setMotionPlaying] = useState(false);

  return (
    <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 shadow-arcade space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#14B8A6]">
          <Sparkles className="w-4 h-4" />
          <span>Interactive Visual Explainer</span>
        </div>
        <span className="text-[11px] font-mono text-slate-400">Tap controls to animate</span>
      </div>

      {/* 1. Skeleton / Semantic DOM Tree */}
      {type === 'skeleton-tree' && (
        <div className="space-y-4">
          <PillBar
            value={skeletonFocus}
            onChange={setSkeletonFocus}
            options={[
              { value: 'doctype', label: '<!DOCTYPE>' },
              { value: 'head', label: '<head>' },
              { value: 'header', label: '<header>' },
              { value: 'nav', label: '<nav>' },
              { value: 'main', label: '<main>' },
              { value: 'article', label: '<article>' },
              { value: 'footer', label: '<footer>' },
            ]}
          />
          <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-4 space-y-2 font-mono text-xs">
            {[
              { id: 'doctype', label: '<!DOCTYPE html> — Activates HTML5 Standards Mode' },
              { id: 'head', label: '<head> — Invisible metadata, charset & <title>' },
              { id: 'header', label: '<header> — Top logo & brand banner' },
              { id: 'nav', label: '<nav> — Primary site navigation links' },
              { id: 'main', label: '<main> — Unique core page content' },
              { id: 'article', label: '<article> — Standalone card or blog post' },
              { id: 'footer', label: '<footer> — Closing copyright & links' },
            ].map((node) => {
              const active = skeletonFocus === node.id || (skeletonFocus === 'html' && node.id === 'doctype') || (skeletonFocus === 'body' && node.id === 'main');
              return (
                <motion.div
                  key={node.id}
                  animate={{
                    scale: active ? 1.02 : 1,
                    borderColor: active ? '#14B8A6' : '#343D4B',
                    backgroundColor: active ? 'rgba(20, 184, 166, 0.14)' : '#262D37',
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="px-3 py-2 rounded-lg border text-slate-200"
                >
                  {node.label}
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. Browser Tab / Anchor / Iframe Explainer */}
      {type === 'browser-tab' && (
        <div className="space-y-4">
          <PillBar
            value={tabMode}
            onChange={setTabMode}
            options={[
              { value: 'self', label: 'target="_self" (Same Tab)' },
              { value: 'blank', label: 'target="_blank" + rel="noopener"' },
            ]}
          />
          <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-4 space-y-3">
            <div className="flex items-center gap-2 border-b border-[#343D4B] pb-2.5">
              <div className="px-3 py-1 rounded-t-lg bg-[#262D37] border border-[#343D4B] text-xs font-mono text-white">
                {props.titleDemo ? '<title>Markup School</title>' : 'Current Tab'}
              </div>
              {tabMode === 'blank' && (
                <motion.div
                  initial={{ opacity: 0, x: -16, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  className="px-3 py-1 rounded-t-lg bg-[#14B8A6]/20 border border-[#14B8A6] text-xs font-mono text-[#14B8A6] flex items-center gap-1.5"
                >
                  <span>New Safe Tab</span>
                  <ExternalLink className="w-3 h-3" />
                </motion.div>
              )}
            </div>
            <p className="text-xs text-slate-300">
              {tabMode === 'blank'
                ? 'Opens a separate browser tab while rel="noopener noreferrer" isolates window.opener.'
                : 'Navigates inside the existing browser tab, replacing the current view.'}
            </p>
          </div>
        </div>
      )}

      {/* 3. Image / Overflow / Media Box */}
      {type === 'image-box' && (
        <div className="space-y-4">
          <PillBar
            value={imgState}
            onChange={setImgState}
            options={
              props.mode === 'overflow'
                ? [
                    { value: 'visible', label: 'overflow: visible (Spills)' },
                    { value: 'fixed', label: 'overflow: hidden (Clipped)' },
                  ]
                : [
                    { value: 'broken', label: 'Missing alt + width' },
                    { value: 'fixed', label: 'alt + width/height set' },
                  ]
            }
          />
          <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-5 flex items-center justify-center min-h-[120px]">
            <motion.div
              layout
              className={`w-56 p-3 rounded-xl border-2 transition-colors ${
                imgState === 'fixed'
                  ? 'border-[#14B8A6] bg-[#262D37] overflow-hidden'
                  : 'border-[#EF4444] bg-[#262D37] overflow-visible'
              }`}
            >
              <div className="text-xs font-mono text-white">
                {imgState === 'fixed'
                  ? '✓ Accessible & Cleanly Contained'
                  : '⚠ Layout Shift / Overflowing Content!'}
              </div>
              {imgState !== 'fixed' && (
                <div className="mt-2 -mr-10 px-2 py-1 rounded bg-[#EF4444]/25 border border-[#EF4444] text-[11px] font-mono text-red-200">
                  Spilling outside parent bounds!
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}

      {/* 4. Text & Color Playground */}
      {(type === 'text-playground' || type === 'color-text') && (
        <div className="space-y-4">
          <PillBar
            value={textMode}
            onChange={setTextMode}
            options={[
              { value: 'headings', label: '<h1> Hierarchy' },
              { value: 'span', label: 'Inline <span>' },
              { value: 'colors', label: 'High Contrast' },
              { value: 'lineHeight', label: 'line-height: 1.6' },
            ]}
          />
          <motion.div
            layout
            className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-5 space-y-2"
          >
            {textMode === 'headings' && (
              <>
                <div className="text-xl font-extrabold text-[#FF6B2B]">h1 — Main Page Title</div>
                <div className="text-sm font-bold text-[#14B8A6]">h2 — Section Subtitle</div>
              </>
            )}
            {textMode === 'span' && (
              <p className="text-sm text-slate-200">
                Inline <span className="px-2 py-0.5 rounded bg-[#FF6B2B] text-white font-bold">&lt;span&gt;</span> flows inside a sentence without breaking lines.
              </p>
            )}
            {textMode === 'colors' && (
              <div className="inline-block px-4 py-2 rounded-lg bg-[#14B8A6] text-[#0f172a] font-extrabold text-sm">
                Contrast &gt; 4.5:1 — Crisp &amp; Readable
              </div>
            )}
            {textMode === 'lineHeight' && (
              <p className="text-xs text-slate-200 leading-[1.8]">
                Unitless line-height (1.6–1.8) gives multi-line paragraphs clean vertical breathing room across every screen size.
              </p>
            )}
          </motion.div>
        </div>
      )}

      {/* 5. List & Table Widget */}
      {type === 'list-table' && (
        <div className="space-y-4">
          <PillBar
            value={listMode}
            onChange={setListMode}
            options={[
              { value: 'ul', label: '<ul> Unordered' },
              { value: 'ol', label: '<ol> Ordered' },
              { value: 'th', label: '<table> with <th>' },
            ]}
          />
          <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-4 text-xs text-slate-200">
            {listMode === 'ul' && (
              <ul className="list-disc pl-5 space-y-1">
                <li>Semantic HTML5</li>
                <li>Box Model</li>
                <li>Flexbox</li>
              </ul>
            )}
            {listMode === 'ol' && (
              <ol className="list-decimal pl-5 space-y-1 text-[#14B8A6]">
                <li>Read Theory</li>
                <li>Animate Explainer</li>
                <li>Solve Challenge</li>
              </ol>
            )}
            {listMode === 'th' && (
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-[#343D4B] text-[#FF6B2B]">
                    <th className="text-left py-1">Tag</th>
                    <th className="text-left py-1">Role</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-1 font-mono">&lt;th&gt;</td>
                    <td className="py-1">Column Header</td>
                  </tr>
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* 6. Interactive Form Widget */}
      {type === 'form-widget' && (
        <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-4 space-y-2.5">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setFormFocus((f) => !f);
            }}
            className="text-xs font-mono text-[#14B8A6] underline cursor-pointer"
          >
            Click &lt;label for="demo"&gt; to toggle focus ring
          </button>
          <div
            className={`px-3 py-2 rounded-lg border text-xs font-mono transition-all ${
              formFocus
                ? 'border-[#FF6B2B] bg-[#262D37] text-white shadow-orangeGlow'
                : 'border-[#343D4B] bg-[#262D37] text-slate-400'
            }`}
          >
            &lt;input id="demo" type="email" required /&gt;{' '}
            {formFocus ? '← Focused!' : ''}
          </div>
        </div>
      )}

      {/* 7. Box Model Visualizer */}
      {type === 'box-model' && (
        <div className="space-y-4">
          <PillBar
            value={boxMode}
            onChange={setBoxMode}
            options={[
              { value: 'content-box', label: 'content-box (Swollen)' },
              { value: 'border-box', label: 'border-box (Locked 240px)' },
            ]}
          />
          <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-5 flex items-center justify-center">
            <motion.div
              animate={{ width: boxMode === 'border-box' ? 240 : 296 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className={`p-4 border-4 rounded-xl text-center font-mono text-xs font-bold ${
                boxMode === 'border-box'
                  ? 'border-[#14B8A6] bg-[#14B8A6]/15 text-[#14B8A6]'
                  : 'border-[#FF6B2B] bg-[#FF6B2B]/15 text-[#FF6B2B]'
              }`}
            >
              {boxMode === 'border-box'
                ? 'Outer Width = 240px (Exact!)'
                : 'Outer Width = 296px (+padding +border)'}
            </motion.div>
          </div>
        </div>
      )}

      {/* 8. Positioning & z-index Stage */}
      {type === 'position-stage' && (
        <div className="space-y-4">
          <PillBar
            value={posMode}
            onChange={setPosMode}
            options={[
              { value: 'relative', label: 'Parent: relative' },
              { value: 'static', label: 'Parent: static (Escapes)' },
              { value: 'z10', label: 'z-index: 10 (Front)' },
            ]}
          />
          <div className="relative h-28 rounded-xl bg-[#1E232A] border border-[#343D4B] p-4 flex items-center justify-center">
            <div className="relative w-52 h-16 rounded-xl bg-[#262D37] border border-[#343D4B] flex items-center justify-center text-xs text-slate-300 font-mono">
              .card
              <motion.span
                animate={{
                  x: posMode === 'static' ? 76 : 0,
                  y: posMode === 'static' ? -24 : 0,
                  zIndex: posMode === 'z10' ? 20 : 5,
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-full bg-[#FF6B2B] text-white text-[10px] font-bold"
              >
                BADGE
              </motion.span>
            </div>
          </div>
        </div>
      )}

      {/* 9. Flexbox Live Stage */}
      {type === 'flex-stage' && (
        <div className="space-y-4">
          <PillBar
            value={flexMode}
            onChange={setFlexMode}
            options={[
              { value: 'row', label: 'flex-start' },
              { value: 'center', label: 'center' },
              { value: 'space-between', label: 'space-between' },
            ]}
          />
          <div
            className={`rounded-xl bg-[#1E232A] border border-[#343D4B] p-4 h-24 flex items-center gap-2 ${
              flexMode === 'center'
                ? 'justify-center'
                : flexMode === 'space-between'
                  ? 'justify-between'
                  : 'justify-start'
            }`}
          >
            {['A', 'B', 'C'].map((item) => (
              <motion.div
                key={item}
                layout
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="w-12 h-12 rounded-xl bg-[#14B8A6] text-[#0f172a] font-mono font-extrabold flex items-center justify-center"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* 10. CSS Grid Live Stage */}
      {type === 'grid-stage' && (
        <div className="space-y-4">
          <PillBar
            value={gridMode}
            onChange={setGridMode}
            options={[
              { value: '3col', label: 'repeat(3, 1fr)' },
              { value: '1fr 2fr', label: '1fr 2fr' },
              { value: 'span2', label: 'grid-column: span 2' },
            ]}
          />
          <div
            className={`rounded-xl bg-[#1E232A] border border-[#343D4B] p-4 grid gap-2 ${
              gridMode === '1fr 2fr' ? 'grid-cols-[1fr_2fr]' : 'grid-cols-3'
            }`}
          >
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className={`rounded-lg bg-[#FF6B2B] text-white font-mono text-xs font-bold p-3 text-center ${
                gridMode === 'span2' ? 'col-span-2' : ''
              }`}
            >
              Tile 1
            </motion.div>
            <motion.div
              layout
              className="rounded-lg bg-[#262D37] border border-[#343D4B] text-[#14B8A6] font-mono text-xs font-bold p-3 text-center"
            >
              Tile 2
            </motion.div>
            <motion.div
              layout
              className="rounded-lg bg-[#262D37] border border-[#343D4B] text-[#14B8A6] font-mono text-xs font-bold p-3 text-center"
            >
              Tile 3
            </motion.div>
          </div>
        </div>
      )}

      {/* 11. Transitions, Transforms & Keyframes Stage */}
      {type === 'motion-stage' && (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => {
              soundEngine.playCombo(1);
              setMotionPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FF6B2B] text-white text-xs font-semibold shadow-orangeGlow"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{motionPlaying ? 'Reset Transform / Keyframe' : 'Trigger Animated Demo'}</span>
          </button>
          <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-6 flex items-center justify-center">
            <motion.div
              animate={
                motionPlaying
                  ? { scale: 1.15, rotate: -10, y: -6 }
                  : { scale: 1, rotate: 0, y: 0 }
              }
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="px-5 py-3 rounded-xl bg-[#14B8A6] text-[#0f172a] font-mono font-extrabold text-sm"
            >
              transform + transition
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}
