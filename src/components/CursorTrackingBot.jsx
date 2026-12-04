import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import soundEngine from '../utils/soundEngine';

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Interactive 3D Web-Dev Companion ("Markup Bot"):
 * Sleek dark-slate spatial code bot with pure CSS 3D depth, global cursor-tracking
 * visor & OLED eyes, pulsing HTML/CSS reactor core, articulated { } bracket arms,
 * orbiting holo-chips, and playful click/hover expressions.
 */
export default function CursorTrackingBot({ className = '' }) {
  const botRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [happyBurst, setHappyBurst] = useState(false);
  const burstTimerRef = useRef(null);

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

  // Delayed Torso & Brace Arm springs (lifelike multi-part inertia)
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
      if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
    };
  }, [rawX, rawY]);

  const triggerChirp = () => {
    soundEngine.playCombo(3);
    setHappyBurst(true);
    if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
    burstTimerRef.current = setTimeout(() => {
      setHappyBurst(false);
    }, 1400);
  };

  const isHappy = hovered || happyBurst;

  return (
    <motion.div
      ref={botRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={triggerChirp}
      style={{ perspective: '1100px' }}
      className={`relative w-[260px] sm:w-[310px] h-[270px] sm:h-[290px] mx-auto flex items-center justify-center select-none cursor-pointer ${className}`}
      role="button"
      tabIndex={0}
      aria-label="Markup Bot 3D Web-Dev Companion — move cursor to look around or click to wave"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerChirp();
        }
      }}
    >
      {/* Ambient Radial Aura */}
      <motion.div
        animate={{
          scale: isHappy ? 1.15 : [0.95, 1.05, 0.95],
          opacity: isHappy ? 0.58 : 0.35,
        }}
        transition={{ duration: 3.4, repeat: isHappy ? 0 : Infinity, ease: 'easeInOut' }}
        className="absolute w-52 h-52 rounded-full blur-2xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(20,184,166,0.42) 0%, rgba(255,107,43,0.34) 55%, transparent 78%)',
        }}
      />

      {/* Spark Wave Pulse on Click */}
      <AnimatePresence>
        {happyBurst && (
          <motion.div
            key="spark-wave"
            initial={{ scale: 0.55, opacity: 0.85 }}
            animate={{ scale: 1.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="absolute w-44 h-44 rounded-full border-2 border-[#FF6B2B] pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Orbiting Holo-Chips */}
      <motion.div
        animate={{ y: [-6, 6, -6], x: [-3, 3, -3] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-5 left-2 sm:left-3 px-2.5 py-1 rounded-full bg-[#1E232A]/90 border border-[#FF6B2B]/70 text-[#FF6B2B] font-mono text-[10px] font-extrabold shadow-[0_0_12px_rgba(255,107,43,0.45)] pointer-events-none"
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
            {/* Side Metallic Ear Nodes */}
            <div className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-2.5 h-9 rounded-l-lg bg-[#FF6B2B] shadow-[0_0_12px_rgba(255,107,43,0.6)]" />
            <div className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-2.5 h-9 rounded-r-lg bg-[#14B8A6] shadow-[0_0_12px_rgba(20,184,166,0.6)]" />

            {/* Recessed OLED Screen */}
            <div className="relative w-full h-full rounded-[18px] bg-[#0F141B] border border-[#14B8A6]/45 overflow-hidden flex flex-col items-center justify-center shadow-[inset_0_0_18px_rgba(0,0,0,0.9)]">
              {/* Subtle Scanline Sheen */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(20,184,166,0.16) 4px)',
                }}
              />

              {/* Expressive Eyes Tracking Cursor */}
              <motion.div
                style={{ x: eyeX, y: eyeY }}
                className="relative z-10 flex items-center justify-center gap-7"
              >
                {isHappy ? (
                  <>
                    <span className="font-mono text-xl font-black text-[#14B8A6] leading-none drop-shadow-[0_0_8px_#14B8A6]">
                      ^
                    </span>
                    <span className="font-mono text-xl font-black text-[#14B8A6] leading-none drop-shadow-[0_0_8px_#14B8A6]">
                      ^
                    </span>
                  </>
                ) : (
                  <>
                    <motion.span
                      animate={{ scaleY: [1, 1, 0.12, 1] }}
                      transition={{
                        duration: 4.5,
                        repeat: Infinity,
                        times: [0, 0.92, 0.96, 1],
                      }}
                      className="w-3.5 h-5 rounded-full bg-[#14B8A6] shadow-[0_0_12px_#14B8A6]"
                    />
                    <motion.span
                      animate={{ scaleY: [1, 1, 0.12, 1] }}
                      transition={{
                        duration: 4.5,
                        repeat: Infinity,
                        times: [0, 0.92, 0.96, 1],
                      }}
                      className="w-3.5 h-5 rounded-full bg-[#14B8A6] shadow-[0_0_12px_#14B8A6]"
                    />
                  </>
                )}
              </motion.div>

              {/* </> Mouth Glyph */}
              <motion.div
                style={{ x: mouthX, y: mouthY }}
                className="relative z-10 mt-1.5 font-mono text-[11px] font-extrabold tracking-widest text-[#FF6B2B] drop-shadow-[0_0_8px_rgba(255,107,43,0.75)]"
              >
                {isHappy ? '^_^' : '</>'}
              </motion.div>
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
              isHappy
                ? { y: [-4, 2, -4], rotate: [-12, 4, -12] }
                : { y: [-2, 3, -2] }
            }
            transition={{
              duration: isHappy ? 0.65 : 2.8,
              repeat: Infinity,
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
            {/* Pulsing Teal HTML/CSS Power Core */}
            <motion.div
              animate={{
                scale: isHappy ? [1, 1.15, 1] : [0.95, 1.06, 0.95],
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

            {/* Bottom Thruster Bar */}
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
              isHappy
                ? { y: [2, -5, 2], rotate: [12, -8, 12] }
                : { y: [3, -2, 3] }
            }
            transition={{
              duration: isHappy ? 0.65 : 2.8,
              repeat: Infinity,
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
  );
}
