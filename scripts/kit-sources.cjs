// Keep each citation next to the setup it documents in the Markdown exports.
module.exports = function kitSources(note) {
  if (!note?.sources?.length) return '';
  const links = note.sources.filter(source => source.url.startsWith('https://'))
    .map(({ label, url }) => `- [${label}](${url})`);
  return links.length ? '\n\n' + links.join('\n') : '';
};
