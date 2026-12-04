import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import soundEngine from '../utils/soundEngine';

/**
 * Compact spinning 3D Rank Emblem cube on ProfileDashboard showing
 * LV.{level}, HTML5, CSS3, {streak}D, {xp}XP, and ARCADE on metallic-slate faces.
 * Clicking gives a smooth speed burst.
 */
export default function RankPrism3D({ level = 1, streak = 0, xp = 0 }) {
  const cubeRef = useRef(null);
  const boostUntilRef = useRef(0);
  const [boostActive, setBoostActive] = useState(false);

  const half = 34; // 68px cube

  useEffect(() => {
    let rafId = null;
    let lastTime = performance.now();
    let angle = 0;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const isBoost = now < boostUntilRef.current;
      const speed = isBoost ? 220 : 38;
      angle = (angle + speed * dt) % 3600;

      if (cubeRef.current) {
        const tiltX = -16 + Math.sin(angle * 0.025) * 10;
        cubeRef.current.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${angle.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSpinBoost = () => {
    soundEngine.playCombo(2);
    boostUntilRef.current = performance.now() + 900;
    setBoostActive(true);
    setTimeout(() => setBoostActive(false), 900);
  };

  const faces = [
    { label: `LV.${level}`, color: '#14B8A6', border: '#14B8A6', transform: `rotateY(0deg) translateZ(${half}px)` },
    { label: `${streak}D`, color: '#FF6B2B', border: '#FF6B2B', transform: `rotateY(180deg) translateZ(${half}px)` },
    { label: 'HTML5', color: '#FF6B2B', border: '#FF6B2B', transform: `rotateY(90deg) translateZ(${half}px)` },
    { label: 'CSS3', color: '#14B8A6', border: '#14B8A6', transform: `rotateY(-90deg) translateZ(${half}px)` },
    { label: `${xp}XP`, color: '#F8FAFC', border: '#475569', transform: `rotateX(90deg) translateZ(${half}px)` },
    { label: 'STUDIO', color: '#94A3B8', border: '#475569', transform: `rotateX(-90deg) translateZ(${half}px)` },
  ];

  return (
    <motion.button
      type="button"
      onClick={handleSpinBoost}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
      style={{ perspective: '700px' }}
      className="relative w-24 h-24 shrink-0 flex items-center justify-center cursor-pointer select-none focus:outline-none"
      title="Click to spin Rank Prism"
      aria-label={`Rank Prism Level ${level}, ${streak} day streak`}
    >
      <div
        aria-hidden="true"
        className={`absolute w-16 h-16 rounded-full blur-xl transition-opacity pointer-events-none ${
          boostActive ? 'opacity-80' : 'opacity-35'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(20,184,166,0.5) 0%, rgba(255,107,43,0.45) 70%)',
        }}
      />

      <div
        ref={cubeRef}
        className="relative w-[68px] h-[68px]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {faces.map((face) => (
          <div
            key={face.label}
            className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#2E3744]/95 to-[#1E232A]/95 flex items-center justify-center font-mono text-[11px] font-black tracking-tight"
            style={{
              transform: face.transform,
              border: `1.5px solid ${face.border}`,
              color: face.color,
              boxShadow: `inset 0 0 12px rgba(0,0,0,0.5), 0 0 10px ${face.border}33`,
            }}
          >
            {face.label}
          </div>
        ))}
      </div>
    </motion.button>
  );
}
