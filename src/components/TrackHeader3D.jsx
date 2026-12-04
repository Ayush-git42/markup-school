import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Compact interactive 3D isometric layered visual for TrackExplorer headers:
 * - html5: 3 stacked translucent DOM planes (<html>, <body>, <semantic>)
 * - css3: 3D Isometric CSS Box Model stack (margin, border, padding, content)
 */
export default function TrackHeader3D({ trackId = 'html5' }) {
  const [hovered, setHovered] = useState(false);

  const isCss = trackId === 'css3';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ perspective: '1000px' }}
      className="relative w-44 h-36 mx-auto md:mx-0 flex items-center justify-center select-none cursor-pointer shrink-0"
      aria-label={isCss ? '3D Isometric CSS Box Model' : '3D Stacked DOM Planes'}
    >
      <motion.div
        animate={{
          rotateX: hovered ? 56 : 50,
          rotateZ: hovered ? -24 : -32,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-28 h-28 flex items-center justify-center"
      >
        {isCss ? (
          <>
            {/* Margin (Orange Outer Frame) */}
            <motion.div
              animate={{ z: hovered ? -18 : -6 }}
              transition={{ type: 'spring', stiffness: 210, damping: 20 }}
              className="absolute inset-0 rounded-xl border-2 border-dashed border-[#FF6B2B] bg-[#FF6B2B]/12 flex items-start justify-start p-1.5"
            >
              <span className="font-mono text-[8px] font-bold text-[#FF6B2B]">margin</span>
            </motion.div>

            {/* Border (Slate Frame) */}
            <motion.div
              animate={{ z: hovered ? 8 : 4 }}
              transition={{ type: 'spring', stiffness: 210, damping: 20 }}
              className="absolute inset-2.5 rounded-xl border-2 border-slate-400/75 bg-[#262D37]/85 flex items-start justify-start p-1.5"
            >
              <span className="font-mono text-[8px] font-bold text-slate-300">border</span>
            </motion.div>

            {/* Padding (Teal Frame) */}
            <motion.div
              animate={{ z: hovered ? 32 : 14 }}
              transition={{ type: 'spring', stiffness: 210, damping: 20 }}
              className="absolute inset-5 rounded-lg border-2 border-[#14B8A6] bg-[#14B8A6]/18 flex items-start justify-start p-1"
            >
              <span className="font-mono text-[8px] font-bold text-[#14B8A6]">padding</span>
            </motion.div>

            {/* Content Core */}
            <motion.div
              animate={{ z: hovered ? 56 : 24 }}
              transition={{ type: 'spring', stiffness: 210, damping: 20 }}
              className="absolute inset-8 rounded-md bg-[#1E232A] border border-white/40 flex items-center justify-center shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
            >
              <span className="font-mono text-[8px] font-extrabold text-white">content</span>
            </motion.div>
          </>
        ) : (
          <>
            {/* Bottom Plane: <html> */}
            <motion.div
              animate={{ z: hovered ? -18 : -4 }}
              transition={{ type: 'spring', stiffness: 210, damping: 20 }}
              className="absolute inset-0 rounded-xl bg-[#1E232A]/85 border-2 border-[#FF6B2B]/80 p-2 flex items-start justify-between shadow-[0_0_14px_rgba(255,107,43,0.25)]"
            >
              <span className="font-mono text-[9px] font-extrabold text-[#FF6B2B]">
                &lt;html&gt;
              </span>
            </motion.div>

            {/* Middle Plane: <body> */}
            <motion.div
              animate={{ z: hovered ? 16 : 8 }}
              transition={{ type: 'spring', stiffness: 210, damping: 20 }}
              className="absolute inset-2 rounded-xl bg-[#262D37]/85 border-2 border-slate-400/60 p-2 flex items-start justify-between backdrop-blur-sm"
            >
              <span className="font-mono text-[9px] font-extrabold text-slate-200">
                &lt;body&gt;
              </span>
            </motion.div>

            {/* Top Plane: <semantic> */}
            <motion.div
              animate={{ z: hovered ? 50 : 22 }}
              transition={{ type: 'spring', stiffness: 210, damping: 20 }}
              className="absolute inset-4 rounded-xl bg-[#14B8A6]/20 border-2 border-[#14B8A6] p-2 flex items-center justify-center backdrop-blur-md shadow-[0_10px_20px_rgba(0,0,0,0.45)]"
            >
              <span className="font-mono text-[9px] font-extrabold text-[#14B8A6]">
                &lt;semantic&gt;
              </span>
            </motion.div>
          </>
        )}
      </motion.div>
    </div>
  );
}
