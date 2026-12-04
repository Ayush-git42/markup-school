import React, { useEffect, useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Download,
  Lock,
  Printer,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import soundEngine from '../utils/soundEngine';

function buildVerificationId(uid = 'guest', trackId = 'html5') {
  const cleanUid = String(uid || 'MSUSER').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  const suffix = cleanUid.slice(0, 6).padEnd(6, 'X');
  const tag = trackId === 'css3' ? 'CSS3' : 'HTML5';
  return `MS-${tag}-${suffix}-2026`;
}

export default function MasteryCertificateModal({
  isOpen,
  onClose,
  track,
  learnerName,
  uid,
  completedCount = 0,
  totalCount = 0,
  samplePreview = false,
}) {
  const certRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const isUnlocked = totalCount > 0 && completedCount >= totalCount && !samplePreview;
  const verificationId = useMemo(
    () => (isUnlocked ? buildVerificationId(uid, track?.id) : 'SAMPLE-PREVIEW-UNVERIFIED'),
    [isUnlocked, uid, track?.id]
  );

  const issueDate = useMemo(
    () =>
      new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    []
  );

  const handlePrint = () => {
    soundEngine.playClick();
    window.print();
  };

  const handleDownloadSvgCert = () => {
    soundEngine.playClick();
    const trackTitle = track?.title || 'HTML5';
    const accent = track?.accent || '#FF6B2B';
    const safeName = (learnerName || 'Developer').replace(/[<>&"]/g, '');
    const watermark = isUnlocked
      ? ''
      : `<text x="500" y="340" text-anchor="middle" font-family="monospace" font-size="52" font-weight="800" fill="rgba(251,191,36,0.18)" transform="rotate(-14 500 340)">SAMPLE PREVIEW — IN PROGRESS</text>`;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="660" viewBox="0 0 1000 660">
  <rect width="1000" height="660" rx="24" fill="#181c22"/>
  <rect x="24" y="24" width="952" height="612" rx="18" fill="#262d37" stroke="${accent}" stroke-width="3"/>
  <rect x="40" y="40" width="920" height="580" rx="12" fill="none" stroke="#343d4b" stroke-width="1.5" stroke-dasharray="6 6"/>
  ${watermark}
  <text x="500" y="105" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700" fill="#14B8A6" letter-spacing="4">MARKUP SCHOOL · OFFICIAL CREDENTIAL</text>
  <text x="500" y="165" text-anchor="middle" font-family="sans-serif" font-size="40" font-weight="800" fill="#ffffff">Certificate of Track Mastery</text>
  <text x="500" y="218" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#94a3b8">This certifies that</text>
  <text x="500" y="285" text-anchor="middle" font-family="sans-serif" font-size="46" font-weight="800" fill="${accent}">${safeName}</text>
  <line x1="250" y1="308" x2="750" y2="308" stroke="#343d4b" stroke-width="2"/>
  <text x="500" y="362" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#e2e8f0">has successfully mastered all ${totalCount} structured interactive modules in</text>
  <text x="500" y="418" text-anchor="middle" font-family="monospace" font-size="34" font-weight="800" fill="#ffffff">${trackTitle} Architecture &amp; Browser Mechanics</text>
  <text x="140" y="545" font-family="monospace" font-size="14" fill="#94a3b8">DATE ISSUED: ${issueDate}</text>
  <text x="860" y="545" text-anchor="end" font-family="monospace" font-size="14" fill="#14B8A6">VERIFY ID: ${verificationId}</text>
</svg>`;

    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `markup-school-${track?.id || 'html5'}-certificate.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && track && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose?.();
          }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            className="w-full max-w-3xl rounded-2xl bg-[#262D37] border border-[#343D4B] shadow-arcade overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-3.5 bg-[#1E232A] border-b border-[#343D4B] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#FF6B2B]" />
                <span className="text-sm font-extrabold text-white">
                  {track.title} Mastery Certificate{' '}
                  {!isUnlocked && (
                    <span className="ml-2 px-2 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-[10px] font-mono">
                      SAMPLE PREVIEW ({completedCount}/{totalCount})
                    </span>
                  )}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                aria-label="Close certificate"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Printable Certificate Canvas */}
            <div className="p-5 sm:p-7 bg-[#181c22]">
              <div
                ref={certRef}
                className="relative rounded-2xl bg-[#262D37] border-2 p-6 sm:p-10 text-center space-y-5 overflow-hidden"
                style={{ borderColor: track.accent || '#FF6B2B' }}
              >
                <div className="absolute inset-3 rounded-xl border border-dashed border-[#343D4B] pointer-events-none" />

                {!isUnlocked && (
                  <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl sm:text-4xl font-mono font-black tracking-widest text-amber-300/15 -rotate-12 border-2 border-amber-300/15 px-6 py-2 rounded-xl">
                      SAMPLE PREVIEW
                    </span>
                  </div>
                )}

                <div className="relative space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E232A] border border-[#343D4B] text-[11px] font-mono text-[#14B8A6]">
                    <Sparkles className="w-3.5 h-3.5 text-[#FF6B2B]" />
                    <span>MARKUP SCHOOL · OFFICIAL CREDENTIAL</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight pt-1">
                    Certificate of Track Mastery
                  </h2>
                  <p className="text-xs text-slate-400">This certifies that</p>
                </div>

                <div className="relative py-2">
                  <p
                    className="text-3xl sm:text-4xl font-extrabold tracking-tight"
                    style={{ color: track.accent || '#FF6B2B' }}
                  >
                    {learnerName || 'Developer'}
                  </p>
                  <div className="mx-auto mt-3 w-56 h-px bg-[#343D4B]" />
                </div>

                <div className="relative space-y-1.5">
                  <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
                    has demonstrated full mastery across all{' '}
                    <strong className="text-white">{totalCount} interactive lessons &amp; sandbox checks</strong> in
                  </p>
                  <p className="text-lg sm:text-xl font-mono font-extrabold text-white">
                    {track.title} Architecture &amp; Browser Mechanics
                  </p>
                </div>

                <div className="relative pt-4 border-t border-[#343D4B] flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
                  <div className="text-left">
                    <span className="text-slate-500 block">ISSUED ON</span>
                    <span className="text-slate-200 font-semibold">{issueDate}</span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E232A] border border-[#343D4B]">
                    {isUnlocked ? (
                      <>
                        <ShieldCheck className="w-4 h-4 text-[#14B8A6]" />
                        <span className="text-[#14B8A6] font-bold">VERIFIED · {verificationId}</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5 text-amber-300" />
                        <span className="text-amber-300">
                          Complete {totalCount - completedCount} more to unlock verified ID
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-5 py-3.5 bg-[#1E232A] border-t border-[#343D4B] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                {isUnlocked ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#14B8A6]" />
                    <span className="text-[#14B8A6]">100% Track Complete — Credential Unlocked</span>
                  </>
                ) : (
                  <span>Preview mode · Official Verification ID unlocks at 100% track completion</span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#262D37] border border-[#343D4B] hover:border-slate-500 text-xs font-semibold text-slate-200"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSvgCert}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white text-xs font-bold shadow-orangeGlow"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Certificate</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
