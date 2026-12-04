import { arrayUnion, doc, runTransaction, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';

const XP_PER_LEVEL = 250;

export function calculateLevel(xp = 0) {
  return Math.floor(Math.max(0, xp) / XP_PER_LEVEL) + 1;
}

export function getLevelProgress(xp = 0) {
  const level = calculateLevel(xp);
  const currentLevelFloor = (level - 1) * XP_PER_LEVEL;
  const xpIntoLevel = xp - currentLevelFloor;
  return {
    level,
    xpIntoLevel,
    xpRequired: XP_PER_LEVEL,
    percent: Math.min(100, Math.round((xpIntoLevel / XP_PER_LEVEL) * 100)),
  };
}

export function getComboMultiplier(comboCount = 0) {
  if (comboCount >= 4) return 2;
  if (comboCount >= 2) return 1.5;
  return 1;
}

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function computeNextStreak(lastActiveDate, currentStreak = 0) {
  const today = getLocalDateKey(new Date());
  if (!lastActiveDate) return { streak: 1, today };
  if (lastActiveDate === today) {
    return { streak: Math.max(1, currentStreak), today };
  }

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = getLocalDateKey(yesterdayDate);

  if (lastActiveDate === yesterday) {
    return { streak: currentStreak + 1, today };
  }
  return { streak: 1, today };
}

/**
 * Track active in-flight XP submissions per (uid, missionId) so rapid double-clicks
 * or Cmd/Ctrl+Enter repeats cannot start overlapping transactions.
 */
const inFlightClaims = new Set();

/**
 * Atomically awards one-time XP, updates level, daily streak, completedChallenges,
 * and propertyMastery[property] inside Cloud Firestore users/{uid}.
 * Returns { alreadyClaimed: true, xpAdded: 0 } if missionId is already completed or in flight.
 */
export async function recordChallengeSolve({
  uid,
  challenge,
  comboCount = 1,
  speedBonus = false,
}) {
  if (!db || !uid || !challenge) {
    throw new Error('Missing Firestore or challenge context.');
  }

  const missionId = challenge.id;
  const isCustom = Boolean(challenge.isCustom);
  const lockKey = missionId ? `${uid}::${missionId}` : null;

  if (!isCustom && lockKey) {
    if (inFlightClaims.has(lockKey)) {
      return {
        alreadyClaimed: true,
        xpAdded: 0,
        earnedXp: 0,
        multiplier: 1,
        newXp: 0,
        newLevel: 1,
        leveledUp: false,
        newStreak: 0,
        isFirstSolve: false,
      };
    }
    inFlightClaims.add(lockKey);
  }

  const userRef = doc(db, 'users', uid);

  try {
    return await runTransaction(db, async (tx) => {
      const snap = await tx.get(userRef);
      const data = snap.exists() ? snap.data() : {};

      const prevXp = data.xp ?? 0;
      const prevLevel = data.level ?? 1;
      const prevStreak = data.streak ?? 0;
      const completed = Array.isArray(data.completedChallenges) ? data.completedChallenges : [];

      if (!isCustom && missionId && completed.includes(missionId)) {
        return {
          alreadyClaimed: true,
          xpAdded: 0,
          earnedXp: 0,
          multiplier: 1,
          newXp: prevXp,
          newLevel: prevLevel,
          leveledUp: false,
          newStreak: prevStreak,
          isFirstSolve: false,
        };
      }

      const multiplier = getComboMultiplier(comboCount);
      const baseXp = challenge.xpReward || 100;
      const speedExtra = speedBonus ? 25 : 0;
      const earnedXp = Math.round(baseXp * multiplier) + speedExtra;

      const newXp = prevXp + earnedXp;
      const newLevel = calculateLevel(newXp);
      const leveledUp = newLevel > prevLevel;
      const { streak: newStreak, today } = computeNextStreak(data.lastActiveDate, prevStreak);

      const prevProperty = data.propertyMastery?.[challenge.property] || {};

      const updatePayload = {
        xp: newXp,
        level: newLevel,
        streak: newStreak,
        lastActiveDate: today,
        propertyMastery: {
          ...(data.propertyMastery || {}),
          [challenge.property]: {
            status: 'mastered',
            masteryScore: 100,
            attempts: (prevProperty.attempts ?? 0) + 1,
            lastMode: challenge.mode,
            lastSolvedAt: today,
          },
        },
        updatedAt: serverTimestamp(),
      };

      if (!isCustom && missionId) {
        updatePayload.completedChallenges = arrayUnion(missionId);
      }

      tx.set(userRef, updatePayload, { merge: true });

      return {
        alreadyClaimed: false,
        xpAdded: earnedXp,
        earnedXp,
        multiplier,
        newXp,
        newLevel,
        leveledUp,
        newStreak,
        isFirstSolve: true,
      };
    });
  } finally {
    if (lockKey) {
      inFlightClaims.delete(lockKey);
    }
  }
}
