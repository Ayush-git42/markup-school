import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Reusable GPU-accelerated 3D cursor-tilt wrapper (±6deg rotateX/rotateY)
 * with a pointer-following radial spotlight sheen. Preserves grid card heights.
 */
export default function TiltCard3D({
  children,
  spotlightColor = 'rgba(255, 107, 43, 0.16)',
  className = '',
}) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const mousePctX = useMotionValue(50);
  const mousePctY = useMotionValue(50);

  const springX = useSpring(normX, { stiffness: 240, damping: 22 });
  const springY = useSpring(normY, { stiffness: 240, damping: 22 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);

  const spotlightBg = useMotionTemplate`radial-gradient(240px circle at ${mousePctX}% ${mousePctY}%, ${spotlightColor}, transparent 75%)`;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    normX.set(px - 0.5);
    normY.set(py - 0.5);
    mousePctX.set(px * 100);
    mousePctY.set(py * 100);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    normX.set(0);
    normY.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '900px' }}
      className={`h-full ${className}`}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full"
      >
        {/* Cursor-Following Radial Spotlight Sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 rounded-2xl pointer-events-none z-10"
        />
        {children}
      </motion.div>
    </div>
  );
}
