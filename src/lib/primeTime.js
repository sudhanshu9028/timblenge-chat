/**
 * Prime Time — an advertised hour a day when everyone is asked to show up.
 *
 * A real-time product with modest traffic spread over 24 hours feels dead at
 * every single hour. The same traffic concentrated into an hour feels busy.
 * This is the cheapest liquidity tool available and it costs nothing to run.
 *
 * There are two windows, one for Asia and one for Europe and the Americas,
 * and each visitor is shown the one that suits their timezone, in their own
 * local time. The windows, and the rule for choosing, live in
 * primeTimeWindows.js, which the server's reminder push uses too.
 */

import { PRIME_TIME_DURATION_MINUTES, windowFor } from './primeTimeWindows';

export const DURATION_MINUTES = PRIME_TIME_DURATION_MINUTES;

// How far out the banner switches from a static line to a live countdown.
export const COUNTDOWN_WINDOW_MINUTES = 3 * 60;

const DAY_MINUTES = 24 * 60;

/** The window for whoever is looking at the page. Browser only. */
export function getViewerWindow(now = new Date()) {
  return windowFor(now.getTimezoneOffset());
}

function minutesUtcNow(now = new Date()) {
  return now.getUTCHours() * 60 + now.getUTCMinutes();
}

/**
 * Where we are relative to today's window.
 *
 * @returns {{ status: 'live'|'soon'|'later', minutesUntil: number, minutesLeft: number }}
 */
export function getPrimeTimeState(now = new Date(), window = getViewerWindow(now)) {
  const nowMin = minutesUtcNow(now);
  const start = window.startUtcMinutes;
  // Minutes since today's (or, just after midnight UTC, yesterday's) start.
  const sinceStart = (nowMin - start + DAY_MINUTES) % DAY_MINUTES;

  if (sinceStart < DURATION_MINUTES) {
    return { status: 'live', minutesUntil: 0, minutesLeft: DURATION_MINUTES - sinceStart };
  }

  const minutesUntil = DAY_MINUTES - sinceStart;

  return {
    status: minutesUntil <= COUNTDOWN_WINDOW_MINUTES ? 'soon' : 'later',
    minutesUntil,
    minutesLeft: 0,
  };
}

/** "2h 14m" / "14m" */
export function formatCountdown(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

/**
 * The window's start in the viewer's own timezone, e.g. "10 PM" or "9:30 PM".
 * A time the reader has to convert themselves creates no urgency.
 */
export function getLocalStartLabel(now = new Date(), window = getViewerWindow(now)) {
  const start = new Date(now);
  start.setUTCHours(Math.floor(window.startUtcMinutes / 60), window.startUtcMinutes % 60, 0, 0);
  const options =
    start.getMinutes() === 0 ? { hour: 'numeric' } : { hour: 'numeric', minute: '2-digit' };
  return start.toLocaleTimeString([], options);
}
