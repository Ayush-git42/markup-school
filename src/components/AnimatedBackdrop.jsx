import React from 'react';
import { motion } from 'framer-motion';

const FLOATING_TOKENS = [
  { text: '<html>', top: '8%', left: '6%', color: '#FF6B2B', duration: 16, delay: 0 },
  { text: 'display: flex', top: '18%', left: '82%', color: '#14B8A6', duration: 20, delay: 1.5 },
  { text: '</>', top: '42%', left: '10%', color: '#14B8A6', duration: 18, delay: 0.8 },
  { text: 'grid-template', top: '65%', left: '86%', color: '#FF6B2B', duration: 22, delay: 2 },
  { text: '@keyframes', top: '78%', left: '14%', color: '#14B8A6', duration: 19, delay: 1 },
  { text: '{ ... }', top: '30%', left: '72%', color: '#94A3B8', duration: 21, delay: 0.4 },
  { text: '<main>', top: '84%', left: '70%', color: '#FF6B2B', duration: 17, delay: 1.8 },
];

/**
 * Ambient Dark Slate Arcade backdrop with subtle floating HTML/CSS code tokens.
 */
export default function AnimatedBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      {/* Ambient radial glows */}
      <div className="absolute -top-40 -left-32 w-96 h-96 rounded-full bg-[#FF6B2B]/8 blur-3xl" />
      <div className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-[#14B8A6]/8 blur-3xl" />

      {/* Floating code tokens */}
      {FLOATING_TOKENS.map((token, idx) => (
        <motion.span
          key={idx}
          initial={{ y: 0, opacity: 0.08 }}
          animate={{
            y: [-14, 16, -14],
            x: [-8, 8, -8],
            opacity: [0.07, 0.16, 0.07],
          }}
          transition={{
            duration: token.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: token.delay,
          }}
          style={{
            top: token.top,
            left: token.left,
            color: token.color,
          }}
          className="absolute font-mono text-xs sm:text-sm font-semibold tracking-tight"
        >
          {token.text}
        </motion.span>
      ))}
    </div>
  );
}
