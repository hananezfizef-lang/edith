// src/core/srs.js — Répétition espacée (SM-2) et Gel de flamme
const DAY_MS = 864e5;

export function updateSRS(card, quality) {
  const now = Date.now();
  const c = { reps: card.reps || 0, interval: card.interval || 1, ease: card.ease || 2.5, ...card };

  if (quality === 0) {
    c.reps = 0;
    c.interval = 1;
    c.ease = Math.max(1.3, +(c.ease - 0.2).toFixed(2));
  } else {
    c.reps += 1;
    if (c.reps === 1) c.interval = 1;
    else if (c.reps === 2) c.interval = 3;
    else c.interval = Math.round(c.interval * c.ease);
    if (quality === 1) c.ease = Math.max(1.3, +(c.ease - 0.05).toFixed(2));
    if (quality === 2) c.ease = Math.min(3.0, +(c.ease + 0.1).toFixed(2));
  }

  c.nextDue = now + c.interval * DAY_MS;
  c.mastered = c.reps >= 4 && c.interval >= 14;
  return c;
}

export function dueCards(errList) {
  const now = Date.now();
  return (errList || []).filter((c) => !c.mastered && (!c.nextDue || c.nextDue <= now));
}

export function checkStreakWithFreeze(dayState, todayStr, yesterdayStr) {
  const d = { last: '', streak: 0, best: 0, freezes: 0, chest: '', ...dayState };
  if (!d.last || d.last === todayStr || d.last === yesterdayStr) return d;

  const diffDays = Math.floor((new Date(todayStr) - new Date(d.last)) / DAY_MS);
  if (diffDays === 2 && d.freezes > 0) {
    d.freezes -= 1;
    d.last = yesterdayStr;
    d.freezeUsed = true;
  }
  return d;
}
