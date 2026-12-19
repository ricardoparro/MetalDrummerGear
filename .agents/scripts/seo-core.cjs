// Public chronology only. The incident "begin" can be a preannouncement, weeks
// before release. Never send feed text, suggested links or analytics to Google Status.
const feedUrl = 'https://status.search.google.com/incidents.json';
const shift = (date, days) => new Date(Date.parse(date) + days * 86400000).toISOString().slice(0, 10);
const pacific = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Los_Angeles' });
const day = value => value && Number.isFinite(Date.parse(value)) ? pacific.format(new Date(value)) : null;

function rollouts(incidents) {
  if (!Array.isArray(incidents)) throw Error('Invalid update feed');
  const results = [];
  for (const item of incidents.slice(0, 150)) {
    if (!/^[a-z0-9]{6,50}$/i.test(item?.id || '') ||
        !/\bcore update\b/i.test(item.external_desc) || !Array.isArray(item.updates)) continue;
    const release = item.updates.find(u => /^Released\b.*\bcore update\b/i.test(u?.text));
    if (!release) continue;
    const date = release.text.match(/\bon ([A-Z][a-z]+ \d{1,2}, \d{4})\b/)?.[1];
    // Do not mistake a retrospective announcement for its effective date.
    const start = date ? day(date + ' 12:00:00 GMT') : day(release.when);
    const end = day(item.end);
    if (!start || (item.end && !end) || (end && end < start)) continue;
    results.push({ id: item.id, start, end });
  }
  return results.sort((a,b) => b.start.localeCompare(a.start));
}

async function googleUpdates() {
  const response = await fetch(feedUrl, { signal: AbortSignal.timeout(6000), redirect: 'error' });
  if (!response.ok) throw Error('Update feed unavailable');
  return rollouts(await response.json());
}

// Only public rollout dates and delivery progress belong in this file. Keep
// it separate from open declines, which gate the Gear History Editor.
async function updateContext(end, triggered, saved, getUpdates = googleUpdates) {
  const review = { ...saved };
  let context = '';
  if (triggered || (review.id && !review.end && review.checked !== end) ||
      (review.pending && review.checked !== end)) {
    const through = review.pending || end;
    try {
      const feed = await getUpdates();
      const recent = date => feed.find(r => r.start <= date && (!r.end || shift(r.end, 7) >= date));
      const match = (triggered && recent(end)) || recent(through);
      const prior = feed.find(r => r.id === review.id);
      if (prior?.end) review.end = prior.end;
      if (match && (!review.id || match.start > review.start)) {
        Object.assign(review, match);
        delete review.sent;
      }
      delete review.pending;
      if (review.id && !review.end) review.checked = end;
      else delete review.checked;
      if (triggered) context = match
        ? 'Google core update ' + match.start + ' → ' + (match.end || 'ongoing') +
          '. Timing alone cannot establish cause.\nhttps://status.search.google.com/incidents/' + match.id
        : 'No recent overlapping Google core rollout found in the feed.';
    } catch {
      if (triggered) {
        review.pending = through;
        context = 'Google update history unavailable. Timing unverified.';
      }
      review.checked = end;
    }
  }
  if (review.end && !review.sent && end < shift(review.end, 7) && triggered) {
    context += '\nRecheck after final data through ' + shift(review.end, 7) + '.';
  }
  return { review, context };
}

// The two full seven-day windows exclude the rollout itself, including both
// boundary days. Results are reported once, even if the initial alert cleared.
async function coreReview(end, review, profiles, queryTotals) {
  if (!review.end || review.sent || end < shift(review.end, 7)) return '';
  const before = { startDate: shift(review.start, -7), endDate: shift(review.start, -1) };
  const after = { startDate: shift(review.end, 1), endDate: shift(review.end, 7) };
  const lines = [
    'Google core follow-up · ' + before.startDate + '–' + before.endDate + ' vs ' + after.startDate + '–' + after.endDate,
  ];
  for (const section of profiles) {
    const tooNew = section.launched && section.launched >= before.startDate;
    const [prev, now] = await Promise.all([
      tooNew ? null : queryTotals(section, before), queryTotals(section, after),
    ]);
    if ((!tooNew && !prev) || !now) throw Error('Incomplete follow-up');
    const delta = k => prev[k] + ' → ' + now[k];
    if (tooNew || !prev.impressions) {
      lines.push(section.name + ' · no comparable baseline. Later week ' + now.clicks + ' clicks, ' +
        now.impressions + ' impressions.');
      continue;
    }
    const loss = prev.clicks - now.clicks;
    const next = loss >= 5 && loss >= prev.clicks * 0.2
      ? 'Review losing pages and repeat searches before editing.'
      : 'No material weekly click decline. Keep monitoring.';
    lines.push(section.name + ' · clicks ' + delta('clicks') + ', impressions ' + delta('impressions') + '. ' + next);
  }
  lines.push('Week-to-week changes may reflect seasonality or site edits. No cause established.');
  return lines.join('\n');
}

module.exports = { shift, rollouts, googleUpdates, updateContext, coreReview };
