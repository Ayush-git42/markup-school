import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const CUBE_FACES = [
  {
    name: 'front',
    glyph: '<html>',
    color: '#FF6B2B',
    border: 'rgba(255, 107, 43, 0.72)',
    glow: 'rgba(255, 107, 43, 0.25)',
    transform: (d) => `rotateY(0deg) translateZ(${d}px)`,
  },
  {
    name: 'back',
    glyph: '{ css }',
    color: '#14B8A6',
    border: 'rgba(20, 184, 166, 0.72)',
    glow: 'rgba(20, 184, 166, 0.25)',
    transform: (d) => `rotateY(180deg) translateZ(${d}px)`,
  },
  {
    name: 'right',
    glyph: '</>',
    color: '#14B8A6',
    border: 'rgba(20, 184, 166, 0.72)',
    glow: 'rgba(20, 184, 166, 0.25)',
    transform: (d) => `rotateY(90deg) translateZ(${d}px)`,
  },
  {
    name: 'left',
    glyph: 'flex',
    color: '#FF6B2B',
    border: 'rgba(255, 107, 43, 0.72)',
    glow: 'rgba(255, 107, 43, 0.25)',
    transform: (d) => `rotateY(-90deg) translateZ(${d}px)`,
  },
  {
    name: 'top',
    glyph: 'grid',
    color: '#14B8A6',
    border: 'rgba(20, 184, 166, 0.72)',
    glow: 'rgba(20, 184, 166, 0.25)',
    transform: (d) => `rotateX(90deg) translateZ(${d}px)`,
  },
  {
    name: 'bottom',
    glyph: '<div>',
    color: '#FF6B2B',
    border: 'rgba(255, 107, 43, 0.72)',
    glow: 'rgba(255, 107, 43, 0.25)',
    transform: (d) => `rotateX(-90deg) translateZ(${d}px)`,
  },
];

/**
 * Pure CSS 3D + Framer Motion centerpiece sculpture:
 * Translucent Dark Slate glass cube with 3 tilted atom-style orbital rings,
 * orbiting web-dev badges, and smooth cursor-reactive tilt + spin acceleration.
 */
export default function WebDevOrbitalCube({ size = 'lg', className = '' }) {
  const isSmall = size === 'sm';
  const stagePx = isSmall ? 200 : 290;
  const cubeSize = isSmall ? 68 : 96;
  const halfCube = cubeSize / 2;
  const ring1Size = isSmall ? 154 : 228;
  const ring2Size = isSmall ? 170 : 250;
  const ring3Size = isSmall ? 142 : 210;

  const containerRef = useRef(null);
  const cubeRef = useRef(null);
  const ring1SpinRef = useRef(null);
  const ring2SpinRef = useRef(null);
  const ring3SpinRef = useRef(null);

  const [hovered, setHovered] = useState(false);
  const pointerTiltRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const hoveredRef = useRef(false);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  useEffect(() => {
    let rafId = null;
    let lastTime = performance.now();
    let angle = 0;

    const animate = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const speed = hoveredRef.current ? 64 : 26;
      angle = (angle + speed * dt) % 3600;

      // Smoothly interpolate pointer tilt
      const tilt = pointerTiltRef.current;
      tilt.x += (tilt.targetX - tilt.x) * 0.1;
      tilt.y += (tilt.targetY - tilt.y) * 0.1;

      if (cubeRef.current) {
        const rotX = -18 + Math.sin(angle * 0.025) * 14 + tilt.x;
        const rotY = angle + tilt.y;
        cubeRef.current.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      if (ring1SpinRef.current) {
        ring1SpinRef.current.style.transform = `rotateZ(${(angle * 1.15).toFixed(2)}deg)`;
      }
      if (ring2SpinRef.current) {
        ring2SpinRef.current.style.transform = `rotateZ(${(-angle * 0.95).toFixed(2)}deg)`;
      }
      if (ring3SpinRef.current) {
        ring3SpinRef.current.style.transform = `rotateZ(${(angle * 1.35).toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerTiltRef.current.targetY = nx * 36;
    pointerTiltRef.current.targetX = -ny * 28;
  };

  const handleMouseLeave = () => {
    setHovered(false);
    pointerTiltRef.current.targetX = 0;
    pointerTiltRef.current.targetY = 0;
  };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        width: `${stagePx}px`,
        height: `${stagePx}px`,
        perspective: '1100px',
      }}
      className={`relative mx-auto flex items-center justify-center select-none cursor-grab active:cursor-grabbing max-w-full ${className}`}
      aria-label="Interactive 3D HTML5 and CSS3 Orbital Cube"
    >
      {/* Ambient Radial Core Glow */}
      <motion.div
        animate={{
          scale: hovered ? [1, 1.14, 1] : [0.96, 1.06, 0.96],
          opacity: hovered ? 0.55 : 0.35,
        }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute rounded-full pointer-events-none blur-2xl"
        style={{
          width: isSmall ? '120px' : '180px',
          height: isSmall ? '120px' : '180px',
          background:
            'radial-gradient(circle, rgba(255,107,43,0.45) 0%, rgba(20,184,166,0.35) 55%, transparent 75%)',
        }}
      />

      {/* 3D Scene Root */}
      <div
        className="relative flex items-center justify-center"
        style={{
          width: `${stagePx}px`,
          height: `${stagePx}px`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Orbital Ring 1: HTML5 */}
        <div
          className="absolute flex items-center justify-center pointer-events-none"
          style={{
            width: `${ring1Size}px`,
            height: `${ring1Size}px`,
            transformStyle: 'preserve-3d',
            transform: 'rotateX(65deg) rotateY(25deg)',
          }}
        >
          <div
            ref={ring1SpinRef}
            className="relative w-full h-full rounded-full border border-[#FF6B2B]/45"
            style={{
              transformStyle: 'preserve-3d',
              boxShadow: '0 0 16px rgba(255, 107, 43, 0.16) inset',
            }}
          >
            <span
              className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#1E232A]/95 border border-[#FF6B2B] text-[#FF6B2B] font-mono font-extrabold shadow-[0_0_12px_rgba(255,107,43,0.65)]"
              style={{
                fontSize: isSmall ? '9px' : '10px',
                transform: 'rotateX(-65deg)',
              }}
            >
              HTML5
            </span>
          </div>
        </div>

        {/* Orbital Ring 2: CSS3 & </> */}
        <div
          className="absolute flex items-center justify-center pointer-events-none"
          style={{
            width: `${ring2Size}px`,
            height: `${ring2Size}px`,
            transformStyle: 'preserve-3d',
            transform: 'rotateX(-65deg) rotateY(25deg)',
          }}
        >
          <div
            ref={ring2SpinRef}
            className="relative w-full h-full rounded-full border border-dashed border-[#14B8A6]/50"
            style={{
              transformStyle: 'preserve-3d',
              boxShadow: '0 0 18px rgba(20, 184, 166, 0.15) inset',
            }}
          >
            <span
              className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#1E232A]/95 border border-[#14B8A6] text-[#14B8A6] font-mono font-extrabold shadow-[0_0_12px_rgba(20,184,166,0.65)]"
              style={{
                fontSize: isSmall ? '9px' : '10px',
                transform: 'rotateX(65deg)',
              }}
            >
              CSS3
            </span>
            <span
              className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full bg-[#1E232A]/95 border border-[#FF6B2B] text-[#FF6B2B] font-mono font-extrabold shadow-[0_0_10px_rgba(255,107,43,0.55)]"
              style={{
                fontSize: isSmall ? '9px' : '10px',
                transform: 'rotateX(65deg)',
              }}
            >
              &lt;/&gt;
            </span>
          </div>
        </div>

        {/* Orbital Ring 3: DOM */}
        <div
          className="absolute flex items-center justify-center pointer-events-none"
          style={{
            width: `${ring3Size}px`,
            height: `${ring3Size}px`,
            transformStyle: 'preserve-3d',
            transform: 'rotateX(75deg) rotateZ(45deg)',
          }}
        >
          <div
            ref={ring3SpinRef}
            className="relative w-full h-full rounded-full border border-slate-400/25"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span
              className="absolute top-1/2 -right-3 -translate-y-1/2 px-2 py-0.5 rounded-full bg-[#1E232A]/95 border border-[#14B8A6] text-[#14B8A6] font-mono font-extrabold shadow-[0_0_12px_rgba(20,184,166,0.6)]"
              style={{
                fontSize: isSmall ? '8px' : '10px',
                transform: 'rotateX(-75deg)',
              }}
            >
              DOM
            </span>
          </div>
        </div>

        {/* Central 3D Translucent Glass Cube */}
        <div
          ref={cubeRef}
          className="relative"
          style={{
            width: `${cubeSize}px`,
            height: `${cubeSize}px`,
            transformStyle: 'preserve-3d',
          }}
        >
          {CUBE_FACES.map((face) => (
            <div
              key={face.name}
              className="absolute inset-0 rounded-xl bg-[#262D37]/80 backdrop-blur-md flex items-center justify-center font-mono font-extrabold tracking-tight"
              style={{
                transform: face.transform(halfCube),
                border: `1.5px solid ${face.border}`,
                boxShadow: `0 0 18px ${face.glow} inset, 0 0 14px ${face.glow}`,
                color: face.color,
                fontSize: isSmall ? '11px' : '14px',
                backfaceVisibility: 'visible',
              }}
            >
              {face.glyph}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
