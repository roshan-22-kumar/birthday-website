"use client";

import { useState, useEffect, useCallback } from "react";

interface CountdownResult {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthday: boolean;
  isPast: boolean;
}

function getBirthdayDate() {
  const now = new Date();
  const thisYear = new Date(now.getFullYear(), 7, 1); // August 1 (0-indexed month)
  if (now > thisYear) {
    return new Date(now.getFullYear() + 1, 7, 1);
  }
  return thisYear;
}

function calculate(): CountdownResult {
  const now = new Date();
  const birthday = getBirthdayDate();
  const diff = birthday.getTime() - now.getTime();

  const isAug1 = now.getMonth() === 7 && now.getDate() === 1;

  if (isAug1) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isBirthday: true, isPast: false };
  }

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isBirthday: false, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, isBirthday: false, isPast: false };
}

export function useCountdown(): CountdownResult {
  const [state, setState] = useState<CountdownResult>(calculate);

  const tick = useCallback(() => {
    setState(calculate());
  }, []);

  useEffect(() => {
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [tick]);

  return state;
}
