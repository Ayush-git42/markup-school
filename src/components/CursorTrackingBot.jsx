import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import soundEngine from '../utils/soundEngine';

const DEV_MICRO_TIPS = [
  'Tip: box-sizing: border-box stops padding from breaking your width!',
  'Did you know? z-index only works on positioned elements!',
  'Pro move: Use <main> instead of <div> for instant SEO & accessibility!',
  'Flexbox trick: flex-shrink: 0 stops icons from squishing in tight rows.',
  'CSS Grid tip: 1fr 2fr shares space AFTER subtracting gap—no overflow!',
  'Security check: Always pair target="_blank" with rel="noopener noreferrer".',
  'Animation tip: animation-fill-mode: forwards freezes your final frame!',
  'Forms tip: Pair <label for="id"> with <input id="id"> for larger tap targets.',
];

const SPARK_GLYPHS = ['<', '>', '{', '}', '*', '</>', '*', '{ }'];

const EXPRESSIONS = [
  { id: 'default', label: 'default' },
  { id: 'happy', label: 'happy' },
  { id: 'codelock', label: 'codelock' },
  { id: 'excited', label: 'excited' },
];

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Interactive 3D Web-Dev Companion ("Markup Bot"):
 * Tracks cursor globally via Framer Motion springs and reacts to clicks with
 * a 360° spin-jump, waving { } bracket arms, cycling OLED visor faces,
 * a 4-second rotating Web-Dev Micro-Tip bubble, and radial code spark bursts.
 */
export default function CursorTrackingBot({ className = '' }) {
  const botRef = useRef(null);
  const tipTimerRef = useRef(null);

  const [hovered, setHovered] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [expressionIdx, setExpressionIdx] = useState(0);
  const [activeTip, setActiveTip] = useState('');
  const [sparkBursts, setSparkBursts] = useState([]);

  // Normalized pointer coordinates relative to bot center (-1 to +1)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Head springs (snappy, expressive)
  const headX = useSpring(rawX, { stiffness: 185, damping: 20 });
  const headY = useSpring(rawY, { stiffness: 185, damping: 20 });
  const headRotateY = useTransform(headX, [-1, 1], [-26, 26]);
  const headRotateX = useTransform(headY, [-1, 1], [18, -18]);
  const headTranslateX = useTransform(headX, [-1, 1], [-8, 8]);
  const headTranslateY = useTransform(headY, [-1, 1], [-6, 6]);

  // Inner OLED face springs (locks onto cursor)
  const faceX = useSpring(rawX, { stiffness: 260, damping: 22 });
  const faceY = useSpring(rawY, { stiffness: 260, damping: 22 });
  const eyeX = useTransform(faceX, [-1, 1], [-11, 11]);
  const eyeY = useTransform(faceY, [-1, 1], [-7, 7]);
  const mouthX = useTransform(faceX, [-1, 1], [-5, 5]);
  const mouthY = useTransform(faceY, [-1, 1], [-3, 3]);

  // Delayed Torso & Brace Arm springs
  const bodyX = useSpring(rawX, { stiffness: 105, damping: 18 });
  const bodyY = useSpring(rawY, { stiffness: 105, damping: 18 });
  const torsoRotateY = useTransform(bodyX, [-1, 1], [-16, 16]);
  const torsoRotateX = useTransform(bodyY, [-1, 1], [10, -10]);

  const armX = useSpring(rawX, { stiffness: 85, damping: 14 });
  const armY = useSpring(rawY, { stiffness: 85, damping: 14 });
  const leftArmRotateZ = useTransform(armY, [-1, 1], [-12, 10]);
  const rightArmRotateZ = useTransform(armY, [-1, 1], [12, -10]);
  const armShiftX = useTransform(armX, [-1, 1], [-6, 6]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!botRef.current) return;
      const rect = botRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const radius = 480;
      rawX.set(clamp((e.clientX - cx) / radius, -1, 1));
      rawY.set(clamp((e.clientY - cy) / radius, -1, 1));
    };

    const handleReset = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('blur', handleReset);
    document.addEventListener('mouseleave', handleReset);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('blur', handleReset);
      document.removeEventListener('mouseleave', handleReset);
      if (tipTimerRef.current) clearTimeout(tipTimerRef.current);
    };
  }, [rawX, rawY]);

  const handleBotClick = () => {
    const nextClick = clickCount + 1;
    setClickCount(nextClick);

    // Cycle through active expressive visor faces: happy (1), codelock (2), excited (3)
    const nextExpr = ((nextClick - 1) % 3) + 1;
    setExpressionIdx(nextExpr);

    // Play rising Web Audio combo chime
    soundEngine.playCombo(((nextClick - 1) % 6) + 1);

    // Show rotating micro-tip for 4 seconds
    const tip = DEV_MICRO_TIPS[(nextClick - 1) % DEV_MICRO_TIPS.length];
    setActiveTip(tip);
    if (tipTimerRef.current) clearTimeout(tipTimerRef.current);
    tipTimerRef.current = setTimeout(() => {
      setActiveTip('');
      setExpressionIdx(0);
    }, 4000);

    // Spawn 8 radial code sparks
    const burstId = Date.now() + Math.random();
    const sparks = SPARK_GLYPHS.map((glyph, idx) => {
      const angle = (idx / SPARK_GLYPHS.length) * Math.PI * 2 + (nextClick % 3) * 0.25;
      const dist = 85 + (idx % 2) * 30;
      return {
        id: `${burstId}-${idx}`,
        glyph,
        color: idx % 2 === 0 ? '#FF6B2B' : '#14B8A6',
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist - 10,
        rot: (idx % 2 === 0 ? 1 : -1) * (40 + idx * 15),
      };
    });

    setSparkBursts((prev) => [...prev.slice(-16), ...sparks]);
    setTimeout(() => {
      setSparkBursts((prev) => prev.filter((s) => !s.id.startsWith(String(burstId))));
    }, 750);
  };

  const activeExpression =
    expressionIdx > 0
      ? EXPRESSIONS[expressionIdx].id
      : hovered
        ? 'happy'
        : 'default';

  const renderVisorFace = () => {
    if (activeExpression === 'happy') {
      return (
        <>
          <motion.div
            style={{ x: eyeX, y: eyeY }}
            className="relative z-10 flex items-center justify-center gap-8"
          >
            <span className="font-mono text-2xl font-black text-[#14B8A6] leading-none drop-shadow-[0_0_10px_#14B8A6]">
              ^
            </span>
            <span className="font-mono text-2xl font-black text-[#14B8A6] leading-none drop-shadow-[0_0_10px_#14B8A6]">
              ^
            </span>
          </motion.div>
          <motion.div
            style={{ x: mouthX, y: mouthY }}
            className="relative z-10 mt-1 font-mono text-xs font-extrabold tracking-widest text-[#FF6B2B] drop-shadow-[0_0_8px_rgba(255,107,43,0.85)]"
          >
            ^_^
          </motion.div>
        </>
      );
    }

    if (activeExpression === 'codelock') {
      return (
        <>
          <motion.div
            style={{ x: eyeX, y: eyeY }}
            className="relative z-10 flex items-center justify-center gap-6"
          >
            <span className="font-mono text-lg font-black text-[#FF6B2B] leading-none drop-shadow-[0_0_10px_#FF6B2B]">
              &lt;
            </span>
            <span className="font-mono text-lg font-black text-[#FF6B2B] leading-none drop-shadow-[0_0_10px_#FF6B2B]">
              &gt;
            </span>
          </motion.div>
          <motion.div
            style={{ x: mouthX, y: mouthY }}
            className="relative z-10 mt-1.5 font-mono text-[11px] font-extrabold tracking-wider text-[#14B8A6] drop-shadow-[0_0_8px_#14B8A6]"
          >
            {'{ CSS }'}
          </motion.div>
        </>
      );
    }

    if (activeExpression === 'excited') {
      return (
        <>
          <motion.div
            style={{ x: eyeX, y: eyeY }}
            className="relative z-10 flex items-center justify-center gap-7"
          >
            <span className="font-mono text-2xl font-black text-[#FBBF24] leading-none drop-shadow-[0_0_10px_#FBBF24]">
              *
            </span>
            <span className="font-mono text-2xl font-black text-[#FBBF24] leading-none drop-shadow-[0_0_10px_#FBBF24]">
              *
            </span>
          </motion.div>
          <motion.div
            style={{ x: mouthX, y: mouthY }}
            className="relative z-10 mt-1 font-mono text-[11px] font-extrabold tracking-widest text-[#14B8A6] drop-shadow-[0_0_8px_#14B8A6]"
          >
            :D
          </motion.div>
        </>
      );
    }

    return (
      <>
        <motion.div
          style={{ x: eyeX, y: eyeY }}
          className="relative z-10 flex items-center justify-center gap-7"
        >
          <motion.span
            animate={{ scaleY: [1, 1, 0.12, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
            className="w-3.5 h-5 rounded-full bg-[#14B8A6] shadow-[0_0_12px_#14B8A6]"
          />
          <motion.span
            animate={{ scaleY: [1, 1, 0.12, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
            className="w-3.5 h-5 rounded-full bg-[#14B8A6] shadow-[0_0_12px_#14B8A6]"
          />
        </motion.div>
        <motion.div
          style={{ x: mouthX, y: mouthY }}
          className="relative z-10 mt-1.5 font-mono text-[11px] font-extrabold tracking-widest text-[#FF6B2B] drop-shadow-[0_0_8px_rgba(255,107,43,0.75)]"
        >
          &lt;/&gt;
        </motion.div>
      </>
    );
  };

  return (
    <motion.div
      ref={botRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleBotClick}
      style={{ perspective: '1100px' }}
      className={`relative w-[270px] sm:w-[320px] h-[285px] sm:h-[305px] mx-auto flex items-center justify-center select-none cursor-pointer ${className}`}
      role="button"
      tabIndex={0}
      aria-label="Markup Bot 3D Web-Dev Companion — click for dev tips and reactions"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleBotClick();
        }
      }}
    >
      {/* Floating Speech Bubble with Web-Dev Micro-Tips */}
      <AnimatePresence mode="wait">
        {activeTip && (
          <motion.div
            key={`${clickCount}-${activeTip}`}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 z-40 w-[250px] sm:w-[275px] rounded-2xl bg-[#1E232A]/95 backdrop-blur-md border border-[#14B8A6]/70 px-3.5 py-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.6),0_0_16px_rgba(20,184,166,0.25)] pointer-events-none"
          >
            <p className="text-[11px] sm:text-xs font-medium text-slate-100 leading-snug text-center">
              {activeTip}
            </p>
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#1E232A] border-r border-b border-[#14B8A6]/70"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ambient Radial Aura */}
      <motion.div
        animate={{
          scale: activeTip ? 1.2 : hovered ? 1.12 : [0.95, 1.05, 0.95],
          opacity: activeTip ? 0.62 : hovered ? 0.5 : 0.35,
        }}
        transition={{ duration: 3.2, repeat: activeTip || hovered ? 0 : Infinity, ease: 'easeInOut' }}
        className="absolute w-52 h-52 rounded-full blur-2xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(20,184,166,0.42) 0%, rgba(255,107,43,0.36) 55%, transparent 78%)',
        }}
      />

      {/* Radial Code Spark Particle Bursts */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
        {sparkBursts.map((spark) => (
          <motion.span
            key={spark.id}
            initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
            animate={{
              x: spark.tx,
              y: spark.ty,
              scale: [0.6, 1.25, 0.8],
              opacity: 0,
              rotate: spark.rot,
            }}
            transition={{ duration: 0.68, ease: 'easeOut' }}
            style={{
              color: spark.color,
              textShadow: `0 0 10px ${spark.color}`,
            }}
            className="absolute font-mono text-xs sm:text-sm font-black"
          >
            {spark.glyph}
          </motion.span>
        ))}
      </div>

      {/* Orbiting Holo-Chips */}
      <motion.div
        animate={{ y: [-6, 6, -6], x: [-3, 3, -3] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-8 left-1 sm:left-2 px-2.5 py-1 rounded-full bg-[#1E232A]/90 border border-[#FF6B2B]/70 text-[#FF6B2B] font-mono text-[10px] font-extrabold shadow-[0_0_12px_rgba(255,107,43,0.45)] pointer-events-none"
      >
        &lt;tag&gt;
      </motion.div>

      <motion.div
        animate={{ y: [6, -6, 6], x: [3, -3, 3] }}
        transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute bottom-10 right-1 sm:right-2 px-2.5 py-1 rounded-full bg-[#1E232A]/90 border border-[#14B8A6]/70 text-[#14B8A6] font-mono text-[10px] font-extrabold shadow-[0_0_12px_rgba(20,184,166,0.45)] pointer-events-none"
      >
        {'{css}'}
      </motion.div>

      {/* Click Spin-Jump Reaction Wrapper */}
      <motion.div
        animate={{
          rotateY: clickCount * 360,
          y: clickCount > 0 ? [0, -20, 0] : 0,
          scale: clickCount > 0 ? [1, 1.07, 1] : 1,
        }}
        transition={{
          rotateY: { type: 'spring', stiffness: 120, damping: 16 },
          y: { duration: 0.45, ease: 'easeOut' },
          scale: { duration: 0.45, ease: 'easeOut' },
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative flex items-center justify-center pt-5"
      >
        {/* Continuous Idle Hovering Frame */}
        <motion.div
          animate={{ y: [-7, 7, -7] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative flex flex-col items-center justify-center gap-3"
        >
          {/* 1. Floating Head / OLED Visor Unit */}
          <motion.div
            style={{
              transformStyle: 'preserve-3d',
              rotateY: headRotateY,
              rotateX: headRotateX,
              x: headTranslateX,
              y: headTranslateY,
            }}
            className="relative"
          >
            {/* Antenna / Spark Fin */}
            <div className="mx-auto w-1.5 h-3.5 bg-gradient-to-t from-[#343D4B] to-[#FF6B2B] rounded-t-full relative">
              <motion.span
                animate={{ scale: [1, 1.35, 1], opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#FF6B2B] shadow-[0_0_12px_#FF6B2B]"
              />
            </div>

            {/* 3D Visor Shell */}
            <div
              className="relative w-40 sm:w-44 h-24 sm:h-[104px] rounded-[26px] bg-gradient-to-b from-[#2E3744] to-[#212730] border-2 border-[#3E4A5C] p-2.5 flex items-center justify-center"
              style={{
                boxShadow:
                  '0 18px 34px rgba(0, 0, 0, 0.55), inset 0 1px 1px rgba(255,255,255,0.16), 0 0 24px rgba(20, 184, 166, 0.18)',
                transformStyle: 'preserve-3d',
              }}
            >
              <div className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-2.5 h-9 rounded-l-lg bg-[#FF6B2B] shadow-[0_0_12px_rgba(255,107,43,0.6)]" />
              <div className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-2.5 h-9 rounded-r-lg bg-[#14B8A6] shadow-[0_0_12px_rgba(20,184,166,0.6)]" />

              {/* Recessed OLED Screen */}
              <div className="relative w-full h-full rounded-[18px] bg-[#0F141B] border border-[#14B8A6]/45 overflow-hidden flex flex-col items-center justify-center shadow-[inset_0_0_18px_rgba(0,0,0,0.9)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(20,184,166,0.16) 4px)',
                  }}
                />
                {renderVisorFace()}
              </div>
            </div>
          </motion.div>

          {/* 2. Articulated Brace Arms { } + Hovering Torso Reactor Core */}
          <div
            className="relative flex items-center justify-center gap-3.5"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Left Sculptural { Brace Arm */}
            <motion.div
              style={{
                rotateZ: leftArmRotateZ,
                x: armShiftX,
              }}
              animate={
                clickCount > 0
                  ? { x: [0, -14, 0], rotate: [0, -24, 0] }
                  : hovered
                    ? { y: [-4, 2, -4], rotate: [-12, 4, -12] }
                    : { y: [-2, 3, -2] }
              }
              transition={{
                duration: clickCount > 0 ? 0.45 : hovered ? 0.65 : 2.8,
                repeat: clickCount > 0 ? 0 : Infinity,
                ease: 'easeInOut',
              }}
              className="font-mono text-4xl sm:text-[42px] font-black text-[#FF6B2B] drop-shadow-[0_0_14px_rgba(255,107,43,0.55)]"
            >
              {'{'}
            </motion.div>

            {/* Geometric Hovering Torso */}
            <motion.div
              style={{
                transformStyle: 'preserve-3d',
                rotateY: torsoRotateY,
                rotateX: torsoRotateX,
              }}
              className="relative w-24 sm:w-28 h-20 rounded-2xl bg-gradient-to-b from-[#2A3340] to-[#1E232A] border-2 border-[#343D4B] flex flex-col items-center justify-center gap-1.5 shadow-[0_14px_26px_rgba(0,0,0,0.5)]"
            >
              <motion.div
                animate={{
                  scale: activeTip ? [1, 1.18, 1] : [0.95, 1.06, 0.95],
                  boxShadow: [
                    '0 0 12px rgba(20,184,166,0.45)',
                    '0 0 22px rgba(20,184,166,0.85)',
                    '0 0 12px rgba(20,184,166,0.45)',
                  ],
                }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="px-2.5 py-1 rounded-xl bg-[#0F141B] border border-[#14B8A6] text-[10px] font-mono font-extrabold text-[#14B8A6]"
              >
                HTML/CSS
              </motion.div>

              <div className="flex items-center gap-1.5">
                <span className="w-2 h-1 rounded-full bg-[#FF6B2B]" />
                <span className="w-5 h-1 rounded-full bg-[#14B8A6]" />
                <span className="w-2 h-1 rounded-full bg-[#FF6B2B]" />
              </div>
            </motion.div>

            {/* Right Sculptural } Brace Arm */}
            <motion.div
              style={{
                rotateZ: rightArmRotateZ,
                x: armShiftX,
              }}
              animate={
                clickCount > 0
                  ? { x: [0, 14, 0], rotate: [0, 24, 0] }
                  : hovered
                    ? { y: [2, -5, 2], rotate: [12, -8, 12] }
                    : { y: [3, -2, 3] }
              }
              transition={{
                duration: clickCount > 0 ? 0.45 : hovered ? 0.65 : 2.8,
                repeat: clickCount > 0 ? 0 : Infinity,
                ease: 'easeInOut',
              }}
              className="font-mono text-4xl sm:text-[42px] font-black text-[#14B8A6] drop-shadow-[0_0_14px_rgba(20,184,166,0.55)]"
            >
              {'}'}
            </motion.div>
          </div>

          {/* Hover Shadow Disc Underneath */}
          <motion.div
            animate={{ scale: [0.9, 1.05, 0.9], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-28 h-3 rounded-full bg-black/70 blur-sm"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
