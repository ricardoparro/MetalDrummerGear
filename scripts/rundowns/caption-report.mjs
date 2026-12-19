// Manual research only. No queue, issue or state writer is invoked.
// Only bounded labels and source pointers may appear in public Actions logs.
import { pathToFileURL } from 'node:url';
import { guitarists } from '../../lib/guitar/catalog.js';
import { rigs } from '../../lib/guitar/rigs.js';
import { drumCatalog } from '../../.agents/scripts/rig-editor.mjs';
import { analyze, claude, groups, EvidenceHold } from './review.mjs';
import { receive } from './loop.mjs';
import { unpackExport } from './brave.mjs';
import { check } from './sources.mjs';

const auditPrompt = [
  'Independently audit this musician’s existing gear history against the timed walkthrough.',
  'Look for one to three useful, specific details including switching, routing or setup choices a player explains.',
  'Compare with the appropriate era. Keep bandmates, previous rigs, demos and host suggestions separate. Do not infer use dates from publication.',
  'Return only {"checks":[{"category":"exact category from categories","cue":17,"finding":"gap"}]}.',
  'cue is the first column of the evidence row, not seconds. Use gap for a verified missing detail, corroborated for an existing fact, conflict for a contradiction, uncertain for an unclear claim. No other fields or speech.',
].join(' ');

export async function captionReport(lane, packet, { ask = claude, lookup, now = Date.now() } = {}) {
  const brave = unpackExport(packet, lane, now);
  const { id, slug } = brave;
  const artist = (lane === 'drums' ? drumCatalog : guitarists).find(item => item.slug === slug);
  check(artist);
  const { meta, transcript, episode } = await receive({ id, slug }, { artist, config: { brave }, lookup });
  const entries = lane === 'drums' ? artist.eras : rigs[slug];
  const today = new Date(now).toISOString().slice(0, 10);
  let evidence,
    hold,
    reads = 0,
    status = 'held';
  const reader = (...args) => {
    const value = ask(...args);
    reads++;
    return value;
  };
  try {
    const result = analyze({
      meta,
      lane,
      artist,
      entries,
      transcript,
      today,
      episode,
      ask: reader,
      onEvidence: checked => {
        evidence = checked;
      },
    });
    status = result.status;
  } catch (error) {
    // Invalid claims stay on hold. An independent evidence audit can still
    // find useful pointers. Do not retry a failed provider call.
    if (!(error instanceof EvidenceHold)) throw Error('Analyst failed');
    hold = error.gate;
  }
  const audit = reader(auditPrompt, { meta, artist, entries, categories: groups[lane], cues: transcript.cues });
  check(Array.isArray(audit?.checks) && audit.checks.length <= 3);
  const pointers = audit.checks.map(({ category, cue, finding }) => {
    check(
      groups[lane].includes(category) &&
        Number.isInteger(cue) &&
        cue >= 0 &&
        cue < transcript.cues.length &&
        ['gap', 'corroborated', 'conflict', 'uncertain'].includes(finding)
    );
    return { category, seconds: Math.floor(transcript.cues[cue][0]), finding };
  });
  return { lane, id, slug, timestamps: transcript.cues.length, reads, status, hold, evidence, pointers };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const lane = process.argv[2];
    const packet = process.env.RUNDOWN_BRAVE_PACKET;
    delete process.env.RUNDOWN_BRAVE_PACKET;
    if (packet) console.log('Caption review', JSON.stringify(await captionReport(lane, packet)));
    else console.log('No private caption input for this instrument.');
  } catch {
    console.error('Caption review incomplete. Check the input, public video metadata and Claude availability.');
    process.exitCode = 1;
  }
}
