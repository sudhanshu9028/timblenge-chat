/**
 * Prime Time windows, and which one suits a given timezone.
 *
 * CommonJS on purpose: server.js requires this for the reminder push, and the
 * browser imports it through src/lib/primeTime.js, so there is one copy of the
 * windows and one rule for choosing between them.
 *
 * Why two windows and not one: a single 10 PM IST slot landed at 11:30 AM in
 * New York and 8:30 AM in California, and the US is the largest search market.
 * Why not "10 PM wherever you are": that spreads people across every
 * timezone's evening, and the point of Prime Time is to put strangers online
 * at the same moment. Two shared windows keep them bunched while giving most
 * visitors one at a sensible local hour.
 *
 * Chosen from GET /api/presence-stats (Nov–Dec 2026): the busiest single hour
 * is 22 UTC, and 16–18 UTC is the other cluster. Re-read it every few months
 * and move these if the peaks move.
 */

const DAY_MINUTES = 24 * 60;

const PRIME_TIME_WINDOWS = [
  // 10 PM India, 9:30 PM Pakistan, 8:30 PM Dubai.
  { id: 'asia', startUtcMinutes: 16 * 60 + 30 },
  // 5 PM New York, 2 PM California, 10 PM London.
  { id: 'west', startUtcMinutes: 22 * 60 },
];

const PRIME_TIME_DURATION_MINUTES = 60;

// The local start we aim for, and the hours nobody should be invited online.
// The quiet hours match pushStore's, so a reminder is never planned for a
// time it wouldn't be allowed to go out.
const TARGET_LOCAL_MINUTES = 21 * 60;
const QUIET_END_LOCAL_MINUTES = 8 * 60;

/**
 * Minutes past local midnight at which `window` starts.
 *
 * @param {{startUtcMinutes: number}} window
 * @param {number} tzOffset  as Date.prototype.getTimezoneOffset() returns it:
 *                           minutes to add to local time to get UTC, so IST
 *                           is -330 and New York in winter is 300
 */
function localStartMinutes(window, tzOffset = 0) {
  const offset = Number.isFinite(tzOffset) ? tzOffset : 0;
  return (((window.startUtcMinutes - offset) % DAY_MINUTES) + DAY_MINUTES) % DAY_MINUTES;
}

/**
 * The window that lands best in this timezone: not in the small hours, and
 * as close to 9 PM local as possible. Somewhere both windows land at night
 * (the Philippines, say) still gets the nearer one, so the page has something
 * honest to show; the push simply won't go out during their quiet hours.
 */
function windowFor(tzOffset = 0) {
  let best = null;
  for (const window of PRIME_TIME_WINDOWS) {
    const local = localStartMinutes(window, tzOffset);
    const diff = Math.abs(local - TARGET_LOCAL_MINUTES);
    const score = {
      window,
      asleep: local < QUIET_END_LOCAL_MINUTES,
      distance: Math.min(diff, DAY_MINUTES - diff),
    };
    if (
      !best ||
      (best.asleep && !score.asleep) ||
      (best.asleep === score.asleep && score.distance < best.distance)
    ) {
      best = score;
    }
  }
  return best.window;
}

module.exports = {
  PRIME_TIME_WINDOWS,
  PRIME_TIME_DURATION_MINUTES,
  localStartMinutes,
  windowFor,
};
