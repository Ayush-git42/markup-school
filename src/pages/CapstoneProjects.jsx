import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  FolderGit2,
  ListChecks,
  RotateCcw,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import SandboxFrame from '../components/SandboxFrame';
import { useAuth } from '../context/AuthContext';
import { CAPSTONE_PROJECTS } from '../data/capstoneProjectsData';
import { recordChallengeSolve } from '../utils/progressUpdater';
import soundEngine from '../utils/soundEngine';

export default function CapstoneProjects({ onBackHome }) {
  const { user, userProfile } = useAuth();
  const [projectIdx, setProjectIdx] = useState(0);
  const project = CAPSTONE_PROJECTS[projectIdx];

  const [html, setHtml] = useState(project.starterHtml);
  const [css, setCss] = useState(project.starterCss);
  const [activeTab, setActiveTab] = useState('css');
  const [evalReport, setEvalReport] = useState({
    allPassed: false,
    passedCount: 0,
    totalCount: project.validationRules.length,
    results: [],
  });
  const [saving, setSaving] = useState(false);
  const [claimedIds, setClaimedIds] = useState(() => new Set());
  const [xpBanner, setXpBanner] = useState('');

  const completedSet = useMemo(
    () => new Set(userProfile?.completedChallenges || []),
    [userProfile?.completedChallenges]
  );
  const isCompleted = completedSet.has(project.id);
  const isClaimed = isCompleted || claimedIds.has(project.id);
  const clearedCount = CAPSTONE_PROJECTS.filter((p) => completedSet.has(p.id)).length;

  useEffect(() => {
    setHtml(project.starterHtml);
    setCss(project.starterCss);
    setXpBanner('');
  }, [project]);

  const handleSubmit = async () => {
    if (isClaimed || saving) return;
    if (!evalReport.allPassed) {
      soundEngine.playError();
      return;
    }

    setSaving(true);
    soundEngine.playSuccess();
    confetti({ particleCount: 75, spread: 70, origin: { y: 0.65 } });
    setClaimedIds((prev) => new Set(prev).add(project.id));

    if (user?.uid) {
      try {
        const res = await recordChallengeSolve({
          uid: user.uid,
          challenge: {
            id: project.id,
            title: `Capstone #${project.number}: ${project.title}`,
            property: project.property,
            mode: 'capstone-project',
            xpReward: project.xpReward,
          },
          comboCount: 1,
        });
        if (res?.alreadyClaimed) {
          setXpBanner('Already claimed (+0 XP Replay)');
        } else if (res?.earnedXp > 0) {
          setXpBanner(`+${res.earnedXp} XP Earned!`);
        }
      } catch (err) {
        console.error('Capstone save failed:', err);
      } finally {
        setSaving(false);
      }
    } else {
      setSaving(false);
    }
  };

  // Cmd/Ctrl + Enter shortcut to verify & submit project
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <main className="relative z-10 max-w-6xl mx-auto px-6 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {onBackHome && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onBackHome();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#262D37] border border-[#343D4B] hover:border-[#FF6B2B] text-xs font-semibold text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back Home</span>
            </button>
          )}
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Mini Capstone UI Projects
              </h1>
              <span className="px-2.5 py-1 rounded-full bg-[#262D37] border border-[#343D4B] text-[11px] font-mono text-[#14B8A6]">
                {clearedCount} / {CAPSTONE_PROJECTS.length} Shipped
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              Real-world HTML5 + CSS3 component builds verified automatically via computed style &amp; DOM checks (+250 XP each).
            </p>
          </div>
        </div>

        <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#262D37] border border-[#343D4B] text-[11px] font-mono text-slate-300">
          <FolderGit2 className="w-3.5 h-3.5 text-[#FF6B2B]" />
          Shortcut: <kbd className="px-1.5 py-0.5 rounded bg-[#181c22] text-white">Cmd/Ctrl + Enter</kbd> to verify
        </span>
      </div>

      {/* 5 Project Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {CAPSTONE_PROJECTS.map((item, idx) => {
          const active = idx === projectIdx;
          const done = completedSet.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setProjectIdx(idx);
              }}
              className={`text-left rounded-2xl p-3.5 border transition-all flex flex-col justify-between gap-2 ${
                active
                  ? 'bg-[#262D37] border-[#FF6B2B] shadow-[0_0_20px_rgba(255,107,43,0.16)]'
                  : done
                  ? 'bg-[#14B8A6]/10 border-[#14B8A6]/45 hover:border-[#14B8A6]'
                  : 'bg-[#262D37]/75 border-[#343D4B] hover:border-slate-500'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className={active ? 'text-[#FF6B2B] font-bold' : 'text-slate-400'}>
                  PROJECT #{item.number}
                </span>
                {done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#14B8A6]" />
                ) : (
                  <span className="text-[#14B8A6]">+250 XP</span>
                )}
              </div>
              <p className="text-xs font-extrabold text-white leading-snug">{item.title}</p>
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace */}
      <motion.section
        key={project.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
      >
        {/* Left: Spec Brief + Editors + Submit */}
        <div className="lg:col-span-6 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono font-bold text-[#FF6B2B]">
                {project.difficulty} · {project.property}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[#14B8A6] font-bold">
                <Zap className="w-3.5 h-3.5 text-[#FF6B2B]" />+{project.xpReward} XP
              </span>
            </div>

            <h2 className="text-lg font-extrabold text-white">{project.title}</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {project.description}
            </p>

            {/* Editor Tabs */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between">
                <div className="inline-flex p-0.5 rounded-xl bg-[#1E232A] border border-[#343D4B]">
                  {['html', 'css'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setActiveTab(tab);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-colors ${
                        activeTab === tab
                          ? 'bg-[#262D37] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Code2 className="w-3.5 h-3.5 text-[#14B8A6]" />
                      <span>{tab.toUpperCase()}</span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setHtml(project.starterHtml);
                    setCss(project.starterCss);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Starter</span>
                </button>
              </div>

              <textarea
                value={activeTab === 'html' ? html : css}
                onChange={(e) =>
                  activeTab === 'html' ? setHtml(e.target.value) : setCss(e.target.value)
                }
                spellCheck={false}
                rows={12}
                className="w-full rounded-xl bg-[#181c22] border border-[#343D4B] focus:border-[#FF6B2B] focus:outline-none p-3.5 font-mono text-xs text-slate-100 leading-relaxed resize-none"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            {xpBanner && (
              <div className="rounded-xl bg-[#14B8A6]/15 border border-[#14B8A6] px-3.5 py-2 text-xs font-mono text-[#14B8A6] font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>{xpBanner} Project shipped &amp; saved to Firestore!</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!evalReport.allPassed || saving || isClaimed}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                  isClaimed
                    ? 'bg-[#14B8A6]/20 border border-[#14B8A6]/50 text-[#14B8A6] cursor-not-allowed pointer-events-none'
                    : evalReport.allPassed && !saving
                    ? 'bg-[#14B8A6] hover:bg-[#0d9488] text-[#0f172a] shadow-[0_0_22px_rgba(20,184,166,0.35)]'
                    : 'bg-[#1E232A] border border-[#343D4B] text-slate-500 cursor-not-allowed pointer-events-none'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {isClaimed
                    ? '✓ Completed (+0 XP Replay)'
                    : saving
                    ? 'Shipping XP...'
                    : evalReport.allPassed
                    ? `Ship Project (+${project.xpReward} XP)`
                    : `Pass Checks (${evalReport.passedCount}/${evalReport.totalCount})`}
                </span>
              </button>

              {projectIdx + 1 < CAPSTONE_PROJECTS.length && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setProjectIdx((i) => i + 1);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#1E232A] border border-[#343D4B] hover:border-[#FF6B2B] text-xs font-semibold text-white"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF6B2B]" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Live Preview + Automated DOM/Computed Style Spec Audit */}
        <div className="lg:col-span-6 rounded-2xl bg-[#262D37] border border-[#343D4B] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#14B8A6] font-bold">LIVE COMPONENT PREVIEW</span>
              <span className="text-slate-400">
                {evalReport.passedCount}/{evalReport.totalCount} specs passing
              </span>
            </div>

            <SandboxFrame
              html={html}
              css={css}
              validationRules={project.validationRules}
              onEvaluate={setEvalReport}
              title={project.title}
              heightClass="h-64"
            />
          </div>

          <div className="rounded-xl bg-[#181c22] border border-[#343D4B] p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-200">
              <ListChecks className="w-4 h-4 text-[#FF6B2B]" />
              <span>AUTOMATED COMPUTED-STYLE &amp; DOM AUDIT</span>
            </div>

            <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
              {evalReport.results.map((r) => (
                <div
                  key={r.id}
                  className={`flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono ${
                    r.passed
                      ? 'bg-[#14B8A6]/10 border-[#14B8A6]/35 text-slate-100'
                      : 'bg-[#1E232A] border-[#343D4B] text-slate-300'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    {r.passed ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#14B8A6] shrink-0" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-[#FF6B2B] shrink-0" />
                    )}
                    <span className="truncate">{r.label}</span>
                  </span>
                  <span className="text-[10px] text-slate-400 shrink-0">{r.actual}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
