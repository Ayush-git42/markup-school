import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const ORBITING_PILLS = [
  { label: '<div>', color: '#FF6B2B', angle: 0, radius: 138, duration: 18 },
  { label: 'flex', color: '#14B8A6', angle: 90, radius: 146, duration: 22 },
  { label: 'grid', color: '#FF6B2B', angle: 180, radius: 138, duration: 18 },
  { label: '@keyframes', color: '#14B8A6', angle: 270, radius: 146, duration: 22 },
];

/**
 * 3D Isometric DOM & CSS Layer Stack sculpture (Pure CSS 3D + Framer Motion).
 * Visualizes HTML5 Skeleton (Bottom) + CSS3 Style Engine (Middle) + Live Render (Top)
 * with spring cursor tilt, hover explosion + vertical light-beam guides, and orbiting pills.
 */
export default function DomLayerSculpture({ className = '' }) {
  const stageRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const rawRotateX = useMotionValue(52);
  const rawRotateZ = useMotionValue(-32);
  const smoothRotateX = useSpring(rawRotateX, { stiffness: 180, damping: 20 });
  const smoothRotateZ = useSpring(rawRotateZ, { stiffness: 180, damping: 20 });

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(52 - ny * 18);
    rawRotateZ.set(-32 + nx * 24);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawRotateX.set(52);
    rawRotateZ.set(-32);
  };

  // Z-depths expand smoothly on hover ("exploded view")
  const zLayer1 = hovered ? -46 : -22;
  const zLayer2 = hovered ? 14 : 10;
  const zLayer3 = hovered ? 74 : 42;

  return (
    <motion.div
      ref={stageRef}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px' }}
      className={`relative w-[290px] sm:w-[320px] h-[250px] sm:h-[270px] mx-auto flex items-center justify-center select-none cursor-pointer ${className}`}
      aria-label="Interactive 3D Isometric DOM and CSS Layer Stack"
    >
      {/* Ambient Radial Aura */}
      <motion.div
        animate={{
          scale: hovered ? 1.15 : [0.96, 1.05, 0.96],
          opacity: hovered ? 0.55 : 0.35,
        }}
        transition={{ duration: 3.5, repeat: hovered ? 0 : Infinity, ease: 'easeInOut' }}
        className="absolute w-52 h-52 rounded-full blur-2xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(20,184,166,0.42) 0%, rgba(255,107,43,0.35) 58%, transparent 80%)',
        }}
      />

      {/* Slowly Orbiting Glowing Tag Pills */}
      {ORBITING_PILLS.map((pill) => (
        <motion.div
          key={pill.label}
          animate={{ rotate: [pill.angle, pill.angle + 360] }}
          transition={{ duration: pill.duration, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 pointer-events-none flex items-center justify-center"
        >
          <motion.span
            animate={{ rotate: [-pill.angle, -(pill.angle + 360)] }}
            transition={{ duration: pill.duration, repeat: Infinity, ease: 'linear' }}
            style={{
              transform: `translateX(${pill.radius}px)`,
              borderColor: `${pill.color}99`,
              color: pill.color,
              boxShadow: `0 0 12px ${pill.color}55`,
            }}
            className="px-2 py-0.5 rounded-full bg-[#1E232A]/90 border text-[10px] font-mono font-bold backdrop-blur-sm"
          >
            {pill.label}
          </motion.span>
        </motion.div>
      ))}

      {/* 3D Isometric Stack Root */}
      <motion.div
        style={{
          transformStyle: 'preserve-3d',
          rotateX: smoothRotateX,
          rotateZ: smoothRotateZ,
        }}
        className="relative w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center"
      >
        {/* Vertical Corner Light-Beam Guides (illuminate on hover explosion) */}
        {[
          'top-2 left-2',
          'top-2 right-2',
          'bottom-2 left-2',
          'bottom-2 right-2',
        ].map((pos, idx) => (
          <motion.div
            key={pos}
            animate={{
              opacity: hovered ? 0.85 : 0.25,
              scaleY: hovered ? 1.4 : 0.85,
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 22 }}
            style={{
              transform: `translateZ(${hovered ? 14 : 10}px) rotateX(-90deg)`,
              transformOrigin: 'center center',
            }}
            className={`absolute ${pos} w-[2px] h-28 rounded-full pointer-events-none ${
              idx % 2 === 0
                ? 'bg-gradient-to-b from-[#14B8A6] via-[#14B8A6]/40 to-[#FF6B2B]'
                : 'bg-gradient-to-b from-[#FF6B2B] via-[#FF6B2B]/40 to-[#14B8A6]'
            }`}
          />
        ))}

        {/* LAYER 1 (Bottom — #FF6B2B Orange Glow): <html> Semantic Skeleton */}
        <motion.div
          animate={{
            z: [zLayer1 - 2, zLayer1 + 3, zLayer1 - 2],
          }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transformStyle: 'preserve-3d',
            boxShadow: '0 0 22px rgba(255, 107, 43, 0.28), inset 0 0 14px rgba(255, 107, 43, 0.14)',
          }}
          className="absolute inset-0 rounded-2xl bg-[#1E232A]/85 backdrop-blur-md border-2 border-[#FF6B2B]/80 p-3 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between text-[9px] font-mono font-bold text-[#FF6B2B]">
            <span>&lt;html&gt; SKELETON</span>
            <span>LAYER 1</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-3.5 rounded bg-[#FF6B2B]/20 border border-[#FF6B2B]/50 px-1.5 flex items-center text-[8px] font-mono text-orange-200">
              &lt;header&gt;
            </div>
            <div className="h-9 rounded bg-[#FF6B2B]/15 border border-[#FF6B2B]/45 px-1.5 py-1 text-[8px] font-mono text-orange-200">
              &lt;main&gt; &lt;article&gt;
            </div>
            <div className="h-3 rounded bg-[#FF6B2B]/20 border border-[#FF6B2B]/50 px-1.5 flex items-center text-[8px] font-mono text-orange-200">
              &lt;footer&gt;
            </div>
          </div>
        </motion.div>

        {/* LAYER 2 (Middle — #14B8A6 Teal Glow): { css } Style & Flex Engine */}
        <motion.div
          animate={{
            z: [zLayer2 - 2, zLayer2 + 4, zLayer2 - 2],
          }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          style={{
            transformStyle: 'preserve-3d',
            boxShadow: '0 0 24px rgba(20, 184, 166, 0.28), inset 0 0 14px rgba(20, 184, 166, 0.15)',
          }}
          className="absolute inset-0 rounded-2xl bg-[#262D37]/80 backdrop-blur-md border-2 border-[#14B8A6]/80 p-3 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between text-[9px] font-mono font-bold text-[#14B8A6]">
            <span>{'{ css }'} ENGINE</span>
            <span>LAYER 2</span>
          </div>
          <div className="rounded-lg bg-[#1E232A]/85 border border-[#14B8A6]/35 p-2 font-mono text-[8px] leading-relaxed text-teal-100 space-y-0.5">
            <div>
              <span className="text-[#14B8A6]">display</span>: flex;
            </div>
            <div>
              <span className="text-[#14B8A6]">gap</span>: 12px;
            </div>
            <div>
              <span className="text-[#14B8A6]">box-shadow</span>: glow;
            </div>
          </div>
        </motion.div>

        {/* LAYER 3 (Top — Crisp Slate/Glass): LIVE RENDER Mini-UI Card */}
        <motion.div
          animate={{
            z: [zLayer3 - 2, zLayer3 + 5, zLayer3 - 2],
          }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          style={{
            transformStyle: 'preserve-3d',
            boxShadow: '0 14px 30px rgba(0, 0, 0, 0.55), inset 0 0 12px rgba(255, 255, 255, 0.08)',
          }}
          className="absolute inset-0 rounded-2xl bg-[#262D37]/90 backdrop-blur-xl border border-slate-300/45 p-3 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="px-1.5 py-0.5 rounded bg-[#14B8A6]/20 border border-[#14B8A6]/60 text-[8px] font-mono font-extrabold text-[#14B8A6]">
              LIVE RENDER
            </span>
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B2B]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]" />
            </div>
          </div>

          <div className="rounded-xl bg-[#1E232A] border border-[#343D4B] p-2 space-y-1.5">
            <div className="flex items-center justify-between text-[9px] font-bold text-white">
              <span>Arcade Card</span>
              <span className="text-[#FF6B2B] font-mono">+100 XP</span>
            </div>
            <div className="h-1.5 rounded-full bg-[#262D37] overflow-hidden">
              <motion.div
                animate={{ width: ['35%', '90%', '35%'] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full rounded-full bg-gradient-to-r from-[#FF6B2B] to-[#14B8A6]"
              />
            </div>
            <div className="grid grid-cols-3 gap-1 pt-0.5">
              <div className="h-3 rounded bg-[#FF6B2B]/25 border border-[#FF6B2B]/40" />
              <div className="h-3 rounded bg-[#14B8A6]/25 border border-[#14B8A6]/40" />
              <div className="h-3 rounded bg-slate-700/60 border border-slate-600/40" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
