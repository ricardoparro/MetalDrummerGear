// UTC windows are shared by manual runs, scheduled jobs and retries. The
// original morning pass remains available when expansion would be unwise.
const hour = 3600000;
const day = 24 * hour;
export const slotAt = time => time.getUTCHours() < 9 ? 'early' :
  time.getUTCHours() < 15 ? 'daily' : 'late';

function freshMetrics(metrics, now) {
  const stamp = metrics.match(/last run (\d{4}-\d\d-\d\d \d\d:\d\d) UTC\*/)?.[1];
  const age = now - Date.parse(stamp?.replace(' ', 'T') + ':00Z');
  const report = metrics.split('\n## Instrument performance\n')[1];
  const end = report?.match(/^\d{4}-\d\d-\d\d – (\d{4}-\d\d-\d\d) vs /)?.[1];
  const lag = +now - Date.parse(end);
  if (!(age >= -300000 && age < 8 * hour && lag >= day && lag < 6 * day) ||
      /data unavailable:/i.test(metrics)) return false;
  return ['Homepage','Drum directory','Drummer profiles','Guitar'].every(section => {
    const rows = report.split('\n').filter(l => l.startsWith('| ' + section + ' | '));
    const cells = rows[0]?.split('|').slice(2,-1) || [];
    return rows.length === 1 && cells.length === 6 && cells.every(c => /^\d+$/.test(c.trim()));
  });
}

export function reviewBudget({now, lane, history, open, filed, metrics, alerts, watch, pace}) {
  const today = now.toISOString().slice(0,10);
  const slot = slotAt(now);
  const dates = Object.values(history);
  const todayRows = dates.filter(r => r.date === today);
  const held = ['hold','blocked','do-not-merge','human','human-founder','needs-human','wip'];
  const has = (i, label) => i.labels.some(l => l.name === label);
  const bank = open.filter(i => has(i,'seo-proposal')).length;
  const active = open.filter(i => has(i,'ai-fix') && !held.some(l => has(i,l))).length;
  const stop = reason => ({reason, slot, lane});
  if (dates.some(r => r.date > today)) return stop('Review history is ahead of the clock');
  if (bank >= 80) return stop('Proposal bank full');
  if (todayRows.length >= 3 || filed.length >= 3 ||
      todayRows.some(r => (r.slot || 'daily') === slot) ||
      filed.some(r => slotAt(new Date(r.created_at)) === slot))
    return stop('This review window is already recorded');
  if (slot === 'daily') return {slot, lane};

  if (pace !== 'adaptive') return stop('Extra reviews disabled');
  if (bank >= 45 || active >= 8) return stop('Preserving capacity for implementation');
  if (!freshMetrics(metrics, now)) return stop('Fresh complete instrument metrics required');
  if (!alerts || Array.isArray(alerts) || typeof alerts !== 'object' || Object.keys(alerts).length)
    return stop('Search decline or missing alert state');
  const age = now - Date.parse(watch?.updated_at);
  if (watch?.event !== 'schedule' || watch.head_branch !== 'main' ||
      watch.status !== 'completed' || watch.conclusion !== 'success' ||
      !(age >= -300000 && age < 18 * hour))
    return stop('Search monitoring unavailable or stale');
  return {slot, lane};
}

// Extra reviews can surface a high-demand page earlier. They cannot repeatedly
// bump the same popular artist to the head of the queue.
export function searchGap(lines) {
  let best = 0;
  for (const line of lines) {
    const match = line.match(/ · (\d+) impressions · (\d+) clicks · [\d.]+% CTR · position [\d.]+$/);
    if (match && Number(match[1]) >= 50 && Number(match[2]) / Number(match[1]) < 0.02)
      best = Math.max(best, Number(match[1]));
  }
  return best;
}

export function canRevisit(date, today, slot) {
  if (!date) return true;
  return Date.parse(today) - Date.parse(date) >= (slot === 'daily' ? 1 : 7) * day;
}

export function logReview(log, entry) {
  const rows = log.filter(r => Date.parse(entry.date) - Date.parse(r.date) < 28 * day);
  if (rows.some(r => r.lane === entry.lane && r.date === entry.date &&
      (r.slot === entry.slot || r.slug === entry.slug))) throw Error('Duplicate gear review');
  return [...rows, entry];
}
