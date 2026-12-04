import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AnimatedBackdrop from './components/AnimatedBackdrop';
import Navbar from './components/Navbar';
import ChallengeArena from './components/ChallengeArena';
import Home from './pages/Home';
import TrackExplorer from './pages/TrackExplorer';
import LessonView from './pages/LessonView';
import ProfileDashboard from './pages/ProfileDashboard';
import LandingAuth from './pages/LandingAuth';
import ArcadeGames from './pages/ArcadeGames';
import CapstoneProjects from './pages/CapstoneProjects';
import Leaderboard from './pages/Leaderboard';
import { useAuth } from './context/AuthContext';
import { ALL_ARENA_CHALLENGES, getLessonById } from './data/tracks';

function parseRouteFromPath(pathname) {
  if (pathname === '/track/html5') return { view: 'track', trackId: 'html5' };
  if (pathname === '/track/css3') return { view: 'track', trackId: 'css3' };
  if (pathname === '/track/javascript') return { view: 'track', trackId: 'javascript' };
  if (pathname === '/arcade/visualizers') {
    return { view: 'arcade', section: 'visualizers', game: 'flexbox' };
  }
  if (pathname === '/arcade') {
    return { view: 'arcade', section: 'games', game: 'flexbox' };
  }
  if (pathname === '/projects') return { view: 'projects' };
  if (pathname === '/leaderboard') return { view: 'leaderboard' };
  if (pathname === '/profile') return { view: 'profile' };
  if (pathname.startsWith('/lesson/')) {
    const lessonId = pathname.replace('/lesson/', '');
    const lesson = getLessonById(lessonId);
    if (lesson) return { view: 'lesson', lesson };
  }
  if (pathname.startsWith('/practice/')) {
    const chId = pathname.replace('/practice/', '');
    const challenge = ALL_ARENA_CHALLENGES.find((c) => c.id === chId);
    if (challenge) return { view: 'practice', challenge };
  }
  return { view: 'home' };
}

export default function App() {
  const { user, userProfile, loading } = useAuth();
  const [route, setRoute] = useState(() =>
    typeof window !== 'undefined'
      ? parseRouteFromPath(window.location.pathname)
      : { view: 'home' }
  );
  const [returnLesson, setReturnLesson] = useState(null);
  const [comboCount, setComboCount] = useState(0);

  const navigate = (nextRoute, urlPath) => {
    setRoute(nextRoute);
    if (typeof window !== 'undefined' && urlPath && window.location.pathname !== urlPath) {
      window.history.pushState({}, '', urlPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1E232A] flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-[#343D4B] border-t-[#FF6B2B] animate-spin" />
        <p className="text-xs font-mono text-slate-400 tracking-wider uppercase">
          Booting Markup School Studio...
        </p>
      </div>
    );
  }

  if (!user) {
    return <LandingAuth />;
  }

  const completedSet = new Set(userProfile?.completedChallenges || []);

  return (
    <div className="relative min-h-screen bg-arcade-grid text-slate-100 overflow-x-hidden">
      <AnimatedBackdrop />

      <Navbar
        currentView={route.view}
        onGoHome={() => {
          setReturnLesson(null);
          navigate({ view: 'home' }, '/');
        }}
        onGoArcade={(section = 'games', game = 'flexbox') => {
          setReturnLesson(null);
          navigate(
            { view: 'arcade', section, game },
            section === 'visualizers' ? '/arcade/visualizers' : '/arcade'
          );
        }}
        onGoProjects={() => {
          setReturnLesson(null);
          navigate({ view: 'projects' }, '/projects');
        }}
        onGoLeaderboard={() => {
          setReturnLesson(null);
          navigate({ view: 'leaderboard' }, '/leaderboard');
        }}
        onGoProfile={() => {
          setReturnLesson(null);
          navigate({ view: 'profile' }, '/profile');
        }}
      />

      <AnimatePresence mode="wait">
        {route.view === 'home' && (
          <motion.div
            key="view-home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <Home
              onOpenTrack={(trackId) =>
                navigate({ view: 'track', trackId }, `/track/${trackId}`)
              }
              onSelectLesson={(lesson) =>
                navigate({ view: 'lesson', lesson }, `/lesson/${lesson.id}`)
              }
              onGoArcade={(section = 'games', game = 'flexbox') =>
                navigate(
                  { view: 'arcade', section, game: game || 'flexbox' },
                  section === 'visualizers' ? '/arcade/visualizers' : '/arcade'
                )
              }
              onLaunchChallenge={(challenge) => {
                setReturnLesson(null);
                navigate(
                  { view: 'practice', challenge },
                  challenge.isCustom ? '/' : `/practice/${challenge.id}`
                );
              }}
            />
          </motion.div>
        )}

        {route.view === 'track' && (
          <motion.div
            key={`view-track-${route.trackId}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <TrackExplorer
              trackId={route.trackId}
              onBackHome={() => navigate({ view: 'home' }, '/')}
              onSelectLesson={(lesson) =>
                navigate({ view: 'lesson', lesson }, `/lesson/${lesson.id}`)
              }
            />
          </motion.div>
        )}

        {route.view === 'lesson' && (
          <motion.div
            key={`view-lesson-${route.lesson.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <LessonView
              lesson={route.lesson}
              isCompleted={completedSet.has(route.lesson.id)}
              completedIds={userProfile?.completedChallenges || []}
              onBackToTrack={(trackId) =>
                navigate({ view: 'track', trackId }, `/track/${trackId}`)
              }
              onSelectLesson={(lesson) =>
                navigate({ view: 'lesson', lesson }, `/lesson/${lesson.id}`)
              }
              onLaunchPractice={(challenge) => {
                setReturnLesson(route.lesson);
                navigate({ view: 'practice', challenge }, `/practice/${challenge.id}`);
              }}
            />
          </motion.div>
        )}

        {route.view === 'practice' && (
          <motion.div
            key={`view-practice-${route.challenge.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="relative z-10"
          >
            <ChallengeArena
              key={route.challenge.id}
              challenge={route.challenge}
              initialStage={returnLesson ? 'practice' : 'concept'}
              backLabel={returnLesson ? `Back to ${returnLesson.tagOrProperty}` : 'Home'}
              comboCount={comboCount}
              onIncrementCombo={() => setComboCount((c) => c + 1)}
              onResetCombo={() => setComboCount(0)}
              onSelectChallenge={(nextCh) => {
                setReturnLesson(null);
                navigate({ view: 'practice', challenge: nextCh }, `/practice/${nextCh.id}`);
              }}
              onBack={() => {
                if (returnLesson) {
                  const target = returnLesson;
                  setReturnLesson(null);
                  navigate({ view: 'lesson', lesson: target }, `/lesson/${target.id}`);
                } else {
                  navigate({ view: 'home' }, '/');
                }
              }}
            />
          </motion.div>
        )}

        {route.view === 'arcade' && (
          <motion.div
            key={`view-arcade-${route.section}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <ArcadeGames
              initialSection={route.section || 'games'}
              initialGame={route.game || 'flexbox'}
              onBackHome={() => navigate({ view: 'home' }, '/')}
            />
          </motion.div>
        )}

        {route.view === 'projects' && (
          <motion.div
            key="view-projects"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <CapstoneProjects onBackHome={() => navigate({ view: 'home' }, '/')} />
          </motion.div>
        )}

        {route.view === 'leaderboard' && (
          <motion.div
            key="view-leaderboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <Leaderboard onBackHome={() => navigate({ view: 'home' }, '/')} />
          </motion.div>
        )}

        {route.view === 'profile' && (
          <motion.div
            key="view-profile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <ProfileDashboard
              onBackHome={() => navigate({ view: 'home' }, '/')}
              onSelectLesson={(lesson) =>
                navigate({ view: 'lesson', lesson }, `/lesson/${lesson.id}`)
              }
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
