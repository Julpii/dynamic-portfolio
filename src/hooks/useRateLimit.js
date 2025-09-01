import { useState, useEffect } from 'react';

export const useRateLimit = (maxAttempts = 5, timeWindow = 60000) => {
  const [attempts, setAttempts] = useState(0);
  const [isBlocked, setIsBlocked] = useState(false);
  const [blockUntil, setBlockUntil] = useState(null);

  const recordAttempt = () => {
    const now = Date.now();
    
    if (isBlocked && now < blockUntil) {
      return false; // Still blocked
    }
    
    if (isBlocked && now >= blockUntil) {
      // Reset after block period
      setIsBlocked(false);
      setAttempts(0);
      setBlockUntil(null);
    }
    
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);
    
    if (newAttempts >= maxAttempts) {
      setIsBlocked(true);
      setBlockUntil(now + timeWindow);
      return false;
    }
    
    return true;
  };

  const resetAttempts = () => {
    setAttempts(0);
    setIsBlocked(false);
    setBlockUntil(null);
  };

  return {
    recordAttempt,
    resetAttempts,
    isBlocked,
    attempts,
    remainingAttempts: Math.max(0, maxAttempts - attempts)
  };
};
