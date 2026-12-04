import { module1 } from './modules/module1.js';
import { module2 } from './modules/module2.js';
import { module3 } from './modules/module3.js';
import { module4 } from './modules/module4.js';
import { module5 } from './modules/module5.js';
import { module6 } from './modules/module6.js';
import { module7 } from './modules/module7.js';
import { module8 } from './modules/module8.js';

export const MODULES = [
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
];

export const ALL_CHALLENGES = MODULES.flatMap((mod) => mod.challenges);

export function getChallengeById(challengeId) {
  return ALL_CHALLENGES.find((challenge) => challenge.id === challengeId) || null;
}

export function getNextChallenge(currentChallengeId) {
  const index = ALL_CHALLENGES.findIndex((c) => c.id === currentChallengeId);
  if (index === -1 || index + 1 >= ALL_CHALLENGES.length) return null;
  return ALL_CHALLENGES[index + 1];
}
