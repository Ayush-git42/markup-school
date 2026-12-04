import { html5Chapters1to3 } from './tracks/html5Chapters1to3.js';
import { html5Chapters4to6 } from './tracks/html5Chapters4to6.js';
import { css3Chapters1to3 } from './tracks/css3Chapters1to3.js';
import { css3Chapters4to6 } from './tracks/css3Chapters4to6.js';
import { jsChapters } from './jsLessons.js';
import { ALL_CHALLENGES } from './curriculum.js';

const curriculumMap = new Map(ALL_CHALLENGES.map((c) => [c.id, c]));

function hydrateLessons(chapters) {
  return chapters.map((chapter) => ({
    ...chapter,
    lessons: chapter.lessons.map((lesson) => {
      const challenge = lesson.challenge || curriculumMap.get(lesson.id) || null;
      return {
        ...lesson,
        challenge,
      };
    }),
  }));
}

const html5Chapters = hydrateLessons([...html5Chapters1to3, ...html5Chapters4to6]);
const css3Chapters = hydrateLessons([...css3Chapters1to3, ...css3Chapters4to6]);
const hydratedJsChapters = hydrateLessons(jsChapters);

export const TRACKS = [
  {
    id: 'html5',
    title: 'HTML5',
    subtitle: 'Structure the web tag-by-tag: page skeleton, links, media, tables, forms & semantics.',
    badge: 'FUNDAMENTALS',
    accent: '#FF6B2B',
    unitLabel: 'Tags Learned',
    locked: false,
    chapters: html5Chapters,
    lessons: html5Chapters.flatMap((c) => c.lessons),
  },
  {
    id: 'css3',
    title: 'CSS3',
    subtitle: 'Design layouts & motion: colors, box model, positioning, Flexbox, Grid & keyframes.',
    badge: 'STYLING & LAYOUT',
    accent: '#14B8A6',
    unitLabel: 'Properties Learned',
    locked: false,
    chapters: css3Chapters,
    lessons: css3Chapters.flatMap((c) => c.lessons),
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    subtitle: 'DOM selection, text updates, classList toggles, click events & live input validation.',
    badge: 'EARLY ACCESS • 5 LABS',
    accent: '#FBBF24',
    unitLabel: 'Starter Labs',
    locked: false,
    chapters: hydratedJsChapters,
    lessons: hydratedJsChapters.flatMap((c) => c.lessons),
  },
];

export const ALL_TRACK_LESSONS = TRACKS.flatMap((t) => t.lessons);

/**
 * Deduplicated pool of all playable challenges across both Track lessons
 * and the 48-challenge module curriculum for the Practice Arena Hub.
 */
export const ALL_ARENA_CHALLENGES = (() => {
  const seen = new Map();
  ALL_TRACK_LESSONS.forEach((l) => {
    if (l.challenge && !seen.has(l.challenge.id)) {
      seen.set(l.challenge.id, l.challenge);
    }
  });
  ALL_CHALLENGES.forEach((c) => {
    if (!seen.has(c.id)) {
      seen.set(c.id, c);
    }
  });
  return Array.from(seen.values());
})();

export function getTrackById(trackId) {
  return TRACKS.find((t) => t.id === trackId) || null;
}

export function getLessonById(lessonId) {
  return ALL_TRACK_LESSONS.find((l) => l.id === lessonId) || null;
}

export function getAdjacentLessons(lessonId) {
  const lesson = getLessonById(lessonId);
  if (!lesson) return { prev: null, next: null };
  const track = getTrackById(lesson.trackId);
  if (!track) return { prev: null, next: null };
  const idx = track.lessons.findIndex((l) => l.id === lessonId);
  return {
    prev: idx > 0 ? track.lessons[idx - 1] : null,
    next: idx >= 0 && idx + 1 < track.lessons.length ? track.lessons[idx + 1] : null,
  };
}
