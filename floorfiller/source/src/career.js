// Career week (v0.12). The flat is home base; each day of the week brings gig offers from promoters, picked on how
// many people follow you and how your last sets went. Gigs pay a fee by grade and win you followers; Sunday is the
// festival if you've earned it. Everything lives in save.career, so a week can be played over several sittings.
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// a gig: which night it plays (a LEVELS key), who books it, the fee for a B, followers needed, and the venue size
const GIGS = {
  loftMid: { level: 'loft', promoter: 'Deep Tuesdays', fee: 80, need: 0, size: 1, when: 'upstairs at The Depot, 9pm' },
  loftLate: { level: 'loft', promoter: 'Loft Sessions', fee: 120, need: 150, size: 1, when: 'The Loft, midnight to 2' },
  b2b: { level: 'b2b', promoter: 'Garage Thursdays', fee: 200, need: 250, size: 2, when: 'The Box, back to back with Lady Saffron', b2b: true },
  boxFri: { level: 'box', promoter: 'Depot Fridays', fee: 300, need: 400, size: 2, when: 'The Box, 1am peak time' },
  boxSat: { level: 'box', promoter: 'Saturday Sound System', fee: 450, need: 700, size: 2, when: 'The Box, Saturday headline slot' },
  field: { level: 'field', promoter: 'Estuary Weekender', fee: 1200, need: 1200, size: 3, when: 'main stage, Sunday sunset' },
};
// what each day can offer
const WEEK = [['loftMid'], ['loftMid', 'loftLate'], ['loftLate'], ['b2b', 'loftLate'], ['boxFri', 'loftLate'], ['boxSat', 'boxFri'], ['field', 'boxSat']];
const GRADE = { A: { pay: 1.5, fol: 1 }, B: { pay: 1, fol: 0.6 }, C: { pay: 0.6, fol: 0.3 }, D: { pay: 0.25, fol: 0.05 } };
const FOLLOW = { 1: 60, 2: 220, 3: 700 };

export function careerState(save) {
  save.career ??= { week: 1, day: 0, cash: 0, followers: 40, history: [], best: {} };
  return save.career;
}
export function offersToday(save) {
  const c = careerState(save);
  return WEEK[c.day].map(k => {
    const g = GIGS[k];
    // a good night in a room counts as much as followers: an A at the night before opens the door
    const vouched = (k === 'boxFri' && c.best.loft === 'A') || (k === 'field' && (c.best.box === 'A' || c.best.b2b === 'A'));
    return { key: k, ...g, locked: c.followers < g.need && !vouched };
  });
}
export function payout(save, gigKey, grade, score, extra = {}) {
  const c = careerState(save), g = GIGS[gigKey], G = GRADE[grade] || GRADE.D;
  const fee = Math.round(g.fee * G.pay / 5) * 5;
  let fol = Math.round(FOLLOW[g.size] * G.fol + score / 400);
  if (extra.ownTracks) fol = Math.round(fol * (1 + 0.15 * extra.ownTracks));   // playing your own records gets you noticed
  if (extra.b2bWon) fol += 60;
  c.cash += fee; c.followers += fol;
  const rank = { A: 4, B: 3, C: 2, D: 1 };
  if (!c.best[g.level] || rank[grade] > rank[c.best[g.level]]) c.best[g.level] = grade;
  c.history.push({ week: c.week, day: c.day, gig: gigKey, grade, fee, fol, score: Math.round(score) });
  if (c.history.length > 60) c.history.shift();
  return { fee, fol };
}
// move on a day; after Sunday a new week starts (returns the week's summary when one ends)
export function nextDay(save) {
  const c = careerState(save);
  c.day++;
  if (c.day > 6) {
    const wk = c.history.filter(h => h.week === c.week);
    const sum = { week: c.week, gigs: wk.length, cash: wk.reduce((s, h) => s + h.fee, 0), fol: wk.reduce((s, h) => s + h.fol, 0), fest: wk.some(h => h.gig === 'field') };
    c.day = 0; c.week++;
    return sum;
  }
  return null;
}
export function gigByKey(k) { return GIGS[k]; }
