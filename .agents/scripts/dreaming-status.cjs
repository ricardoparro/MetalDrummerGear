// Public output is reconstructed solely from bounded counts and calendar dates.
// A missing local snapshot must not turn into zero activity or break delivery.
const lisbon = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Lisbon' });
const counts = ['phase', 'mornings', 'ideas', 'tested', 'trials', 'kept', 'retired',
  'active', 'due', 'prepared', 'inProgress'];
const fields = ['version', 'asOf', 'next', ...counts].sort().join(',');
const unavailable = ['Update unavailable'];
const quantity = (n, label) => n + ' ' + label + (n === 1 ? '' : 's');

function calendarDate(value) {
  return typeof value === 'string' && /^\d{4}-\d\d-\d\d$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

function dreamingStatus(raw, now) {
  if (!raw) return ['No update received'];
  if (typeof raw !== 'string' || raw.length > 1024) return unavailable;
  let m;
  try { m = JSON.parse(raw); } catch { return unavailable; }
  if (!m || m.version !== 1 || Object.keys(m).sort().join(',') !== fields ||
      !counts.every(key => Number.isSafeInteger(m[key]) && m[key] >= 0 && m[key] <= 9999) ||
      m.phase < 1 || m.phase > 3 || m.mornings < 1 || m.mornings > 7 || m.inProgress > 1 ||
      typeof m.asOf !== 'string' || !Number.isFinite(Date.parse(m.asOf)) ||
      new Date(m.asOf).toISOString() !== m.asOf || Date.parse(m.asOf) > now.getTime() + 300000)
    return unavailable;

  const day = lisbon.format(new Date(m.asOf));
  if (m.active ? (!calendarDate(m.next) || m.next <= day) : m.next !== null) return unavailable;
  const today = lisbon.format(now);
  if (day > today) return unavailable;
  if (day < today) return ['Missing today’s update · last received ' + day];

  const details = [
    quantity(m.mornings, 'morning'), quantity(m.ideas, 'idea'), m.tested + ' tested',
  ];
  const current = [
    m.active + ' active', m.due && m.due + ' due for review',
    m.inProgress && '1 in progress', m.prepared && m.prepared + ' awaiting approval',
    m.next && 'next review ' + m.next,
  ].filter(Boolean);
  return [
    details.join(' · '),
    quantity(m.trials, 'trial') + ' started · ' + m.kept + ' kept · ' + m.retired + ' retired',
    current.join(' · '),
    ...(m.phase < 3 ? [m.phase === 1 ? 'Latest update after reflection' : 'Latest update after testing'] : []),
  ];
}

module.exports = { dreamingStatus };
