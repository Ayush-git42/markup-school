import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Flame,
  KeyRound,
  Layers,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import Logo from '../components/Logo';
import { useAuth } from '../context/AuthContext';
import soundEngine from '../utils/soundEngine';

const FEATURE_HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Micro-Concept Cards',
    desc: 'Plain-English mental models & Silent Bug Warnings before every interactive drill.',
    accent: 'text-[#14B8A6]',
    bg: 'bg-[#14B8A6]/10 border-[#14B8A6]/25',
  },
  {
    icon: Zap,
    title: '4 Arcade Modes + Live Sandbox',
    desc: 'Target Match, Bug Hunter, 30s Speed Recall & Reverse Guess verified via getComputedStyle().',
    accent: 'text-[#FF6B2B]',
    bg: 'bg-[#FF6B2B]/10 border-[#FF6B2B]/25',
  },
  {
    icon: Sparkles,
    title: 'Gemini AI CSS Coach',
    desc: 'Diagnostic feedback on broken layouts without spoiling copy-paste answers.',
    accent: 'text-[#14B8A6]',
    bg: 'bg-[#14B8A6]/10 border-[#14B8A6]/25',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Fake Progress',
    desc: 'Every account starts at 0 XP, Level 1, and 0% mastery synced live to Cloud Firestore.',
    accent: 'text-[#FF6B2B]',
    bg: 'bg-[#FF6B2B]/10 border-[#FF6B2B]/25',
  },
];

function formatFirebaseError(err) {
  const code = err?.code || '';
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password') {
    return 'Incorrect email or password. Please try again.';
  }
  if (code === 'auth/user-not-found') {
    return 'No account found with this email address.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'An account with this email already exists. Try signing in instead.';
  }
  if (code === 'auth/weak-password') {
    return 'Password should be at least 6 characters long.';
  }
  if (code === 'auth/popup-closed-by-user') {
    return 'Google sign-in popup was closed before completing.';
  }
  return err?.message || 'Authentication failed. Please try again.';
}

export default function LandingAuth() {
  const {
    isFirebaseConfigured,
    signInWithGoogle,
    registerWithEmail,
    signInWithEmail,
    resetPassword,
  } = useAuth();

  const [mode, setMode] = useState('signin'); // 'signin' | 'signup' | 'reset'
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [muted, setMuted] = useState(() => soundEngine.isMuted());

  const handleToggleSound = () => {
    setMuted(soundEngine.toggleMute());
  };

  const switchMode = (nextMode) => {
    soundEngine.playClick();
    setMode(nextMode);
    setError('');
    setNotice('');
  };

  const handleGoogleSignIn = async () => {
    soundEngine.playClick();
    setError('');
    setNotice('');
    setSubmitting(true);
    try {
      await signInWithGoogle();
      soundEngine.playSuccess();
    } catch (err) {
      soundEngine.playError();
      setError(formatFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    soundEngine.playClick();
    setError('');
    setNotice('');
    setSubmitting(true);

    try {
      if (mode === 'reset') {
        await resetPassword(email);
        soundEngine.playSuccess();
        setNotice('Password reset link sent! Check your inbox.');
      } else if (mode === 'signup') {
        await registerWithEmail({ displayName, email, password });
        soundEngine.playSuccess();
      } else {
        await signInWithEmail({ email, password });
        soundEngine.playSuccess();
      }
    } catch (err) {
      soundEngine.playError();
      setError(formatFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-arcade-grid text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="w-full max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <Logo size="md" />
        <button
          type="button"
          onClick={handleToggleSound}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#262D37] border border-[#343D4B] text-xs font-mono text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
          aria-label={muted ? 'Unmute arcade sound effects' : 'Mute arcade sound effects'}
        >
          {muted ? (
            <>
              <VolumeX className="w-4 h-4 text-slate-400" />
              <span>SFX OFF</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-[#14B8A6]" />
              <span>SFX ON</span>
            </>
          )}
        </button>
      </header>

      {/* Main Split Hero + Auth Card */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Hero Column */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#262D37] border border-[#343D4B] text-xs font-mono text-[#14B8A6]">
            <Flame className="w-3.5 h-3.5 text-[#FF6B2B]" />
            <span>8 MODULES · 48 SANDBOX-VERIFIED CHALLENGES</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
            Master HTML5 &amp; CSS3 by{' '}
            <span className="text-[#FF6B2B]">Fixing Real Layouts</span>, Not Memorizing MCQs.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Train your layout intuition inside a Dark Slate Arcade Studio. Inspect computed styles
            in real time, hunt silent CSS bugs, race 30-second attribute drills, and unlock AI
            diagnostics when you get stuck.
          </p>

          {/* Mini Monospace Arcade Preview Card */}
          <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-4 shadow-arcade">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#343D4B]">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <Code2 className="w-4 h-4 text-[#FF6B2B]" />
                <span>silent-bug-preview.css</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#14B8A6]/15 text-[#14B8A6] text-[11px] font-mono">
                getComputedStyle() verified
              </span>
            </div>
            <pre className="text-xs sm:text-sm font-mono leading-relaxed overflow-x-auto text-slate-200">
              <code>
                <span className="text-slate-400">/* Why is z-index ignored here? */</span>
                {'\n'}
                <span className="text-[#FF6B2B]">.badge</span> {'{\n'}
                {'  '}
                <span className="text-[#14B8A6]">position</span>: relative;{' '}
                <span className="text-slate-400">/* required for stacking */</span>
                {'\n'}
                {'  '}
                <span className="text-[#14B8A6]">z-index</span>: 10;{'\n'}
                {'}'}
              </code>
            </pre>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            {FEATURE_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl bg-[#262D37]/90 border border-[#343D4B] p-4 flex items-start gap-3"
                >
                  <div className={`p-2 rounded-lg border shrink-0 ${item.bg}`}>
                    <Icon className={`w-4 h-4 ${item.accent}`} />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">{item.title}</h2>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Auth Card Column */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl bg-[#262D37] border border-[#343D4B] p-6 sm:p-7 shadow-arcade">
            {!isFirebaseConfigured && (
              <div className="mb-5 rounded-xl border border-[#FF6B2B]/40 bg-[#FF6B2B]/10 p-3.5 text-xs text-orange-200 leading-relaxed">
                <strong className="font-semibold text-[#FF6B2B] block mb-1">
                  Firebase Setup Required
                </strong>
                Copy <code className="text-white">.env.example</code> to{' '}
                <code className="text-white">.env</code> and add your Firebase Web App keys to
                enable Google &amp; Email authentication.
              </div>
            )}

            {/* Mode Tabs */}
            {mode !== 'reset' ? (
              <div className="grid grid-cols-2 p-1 rounded-xl bg-[#1E232A] border border-[#343D4B] mb-6">
                <button
                  type="button"
                  onClick={() => switchMode('signin')}
                  className={`py-2 text-sm font-semibold rounded-lg transition-all ${
                    mode === 'signin'
                      ? 'bg-[#FF6B2B] text-white shadow-orangeGlow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className={`py-2 text-sm font-semibold rounded-lg transition-all ${
                    mode === 'signup'
                      ? 'bg-[#FF6B2B] text-white shadow-orangeGlow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Create Account
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white">Reset Password</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    We will email you a Firebase password reset link.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => switchMode('signin')}
                  className="text-xs font-mono text-[#14B8A6] hover:underline"
                >
                  Back to Sign In
                </button>
              </div>
            )}

            {/* Google OAuth Button */}
            {mode !== 'reset' && (
              <>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleGoogleSignIn}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#1E232A] hover:bg-[#191E24] border border-[#343D4B] hover:border-slate-500 text-sm font-semibold text-white flex items-center justify-center gap-3 transition-colors disabled:opacity-50"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#EA4335"
                      d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.8-5.4 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.3 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <div className="relative my-5">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#343D4B]" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase font-mono">
                    <span className="bg-[#262D37] px-3 text-slate-400">or with email</span>
                  </div>
                </div>
              </>
            )}

            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  key="auth-error"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-4 rounded-xl bg-red-500/10 border border-red-500/35 px-3.5 py-2.5 text-xs text-red-300"
                >
                  {error}
                </motion.div>
              )}
              {notice && (
                <motion.div
                  key="auth-notice"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-4 rounded-xl bg-[#14B8A6]/10 border border-[#14B8A6]/35 px-3.5 py-2.5 text-xs text-[#14B8A6]"
                >
                  {notice}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Email / Password Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Display Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Ayush"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#1E232A] border border-[#343D4B] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF6B2B]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#1E232A] border border-[#343D4B] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF6B2B]"
                  />
                </div>
              </div>

              {mode !== 'reset' && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-medium text-slate-300">Password</label>
                    {mode === 'signin' && (
                      <button
                        type="button"
                        onClick={() => switchMode('reset')}
                        className="text-xs text-[#14B8A6] hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#1E232A] border border-[#343D4B] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF6B2B]"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-4 rounded-xl bg-[#FF6B2B] hover:bg-[#ff7d45] text-white font-semibold text-sm shadow-orangeGlow transition-all disabled:opacity-50"
              >
                {submitting
                  ? 'Connecting...'
                  : mode === 'signup'
                    ? 'Start Training (0 XP)'
                    : mode === 'reset'
                      ? 'Send Reset Email'
                      : 'Enter Arcade Studio'}
              </button>
            </form>

            <p className="mt-5 text-[11px] text-center text-slate-400 font-mono">
              Fresh accounts start at <span className="text-white">0 XP</span> ·{' '}
              <span className="text-[#14B8A6]">Level 1</span> ·{' '}
              <span className="text-[#FF6B2B]">0-day streak</span>
            </p>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
