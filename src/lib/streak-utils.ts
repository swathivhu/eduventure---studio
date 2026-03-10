
'use client';

import { doc, updateDoc, Firestore } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * Updates the user's learning streak based on their last activity.
 * 
 * Logic:
 * - If lastActiveDate is today: do nothing (already active).
 * - If lastActiveDate is yesterday: increment streak.
 * - If lastActiveDate is before yesterday (or null): reset streak to 1.
 */
export function recordActivity(db: Firestore, userId: string, profile: any) {
  if (!db || !userId || !profile) return;

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  
  let lastActive = profile.lastActiveDate ? new Date(profile.lastActiveDate) : null;
  let lastActiveStart = lastActive ? new Date(lastActive.getFullYear(), lastActive.getMonth(), lastActive.getDate()).getTime() : 0;

  const oneDay = 24 * 60 * 60 * 1000;

  // Already recorded today?
  if (lastActiveStart === todayStart) {
    return;
  }

  let newStreak = profile.streak || 0;
  
  if (todayStart - lastActiveStart === oneDay) {
    // Return on consecutive day
    newStreak += 1;
  } else {
    // Gap occurred or first time
    newStreak = 1;
  }

  const newLongest = Math.max(newStreak, profile.longestStreak || 0);
  const totalXP = (profile.xp || 0) + 20; // Bonus for any activity

  const userRef = doc(db, 'users', userId);
  const updateData = {
    streak: newStreak,
    longestStreak: newLongest,
    lastActiveDate: now.toISOString(),
    xp: totalXP
  };

  // Perform non-blocking write
  updateDoc(userRef, updateData).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: userRef.path,
      operation: 'update',
      requestResourceData: updateData,
    });
    errorEmitter.emit('permission-error', permissionError);
  });
}
