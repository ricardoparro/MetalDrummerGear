// The controller repository is private. The production merger updates one
// unassigned label with its result and UTC time. Neither observer needs a key
// for the controller, and the signal never triggers a build or changes main.
const LABEL = 'ops-pr-merger';
// The private merger is due every 15 minutes. Allow four missed slots.
const HOPPER_MAX_HOURS = 1;

async function hopperResult(get, now = new Date()) {
  const { state } = await get('actions/workflows/pr-merger.yml');
  if (state === 'active') return null; // Hosted route, including rollback.
  if (state !== 'disabled_manually') throw new Error('Unconfirmed merger route');

  const label = await get('labels/' + LABEL);
  const match = /^Hopper (success|failure|cancelled) (\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z)$/.exec(label?.description);
  if (label?.name !== LABEL || !match) throw new Error('No merger signal');
  const [, conclusion, at] = match;
  const time = Date.parse(at);
  if (!Number.isFinite(time) || new Date(time).toISOString() !== at.replace('Z', '.000Z') ||
      time > now.getTime() + 5 * 60000) throw new Error('Invalid merger signal time');
  return { source: 'hopper', status: 'completed', conclusion, created_at: at, updated_at: at };
}

module.exports = { hopperResult, HOPPER_MAX_HOURS };
