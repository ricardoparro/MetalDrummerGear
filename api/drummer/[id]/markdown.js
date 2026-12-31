// Vercel Serverless Function - Get drummer profile as markdown
// Issue #451 - Create markdown API endpoints
// Issue #1357 - Include related article links for agent/crawler discoverability

import { drummers, drummerSlug } from '../../drummers/index.js';
import { ALBUM_ARTICLES } from '../../../packages/frontend/data/albumArticles.js';

// Rough token estimate (~4 chars/token) so agents can budget context.
function estimateTokens(text) {
  return Math.ceil(text.length / 4);
}

export default async function handler(req, res) {
  const { id } = req.query;
  
  if (!id) {
    res.status(400).send('# Error\n\nMissing drummer ID parameter.');
    return;
  }

  // The canonical roster owns both identifiers. A second list previously
  // resolved Shannon Larkin’s numeric ID to Scott Travis.
  const key = String(id).toLowerCase();
  const localDrummer = drummers.find(d => String(d.id) === key || drummerSlug(d.name) === key);

  if (!localDrummer) {
    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    res.setHeader('Vary', 'Accept');
    res.status(404).send(`# Drummer Not Found

The drummer "${id}" was not found in our database.

[Browse all drummers](https://metalforge.io)
`);
    return;
  }

  const slug = drummerSlug(localDrummer.name);

  // Generate markdown response
  const today = new Date().toISOString().split('T')[0];

  // Issue #1357: Build related article backlinks (reverse of article→profile links)
  // Own articles first, then articles that only mention this drummer (the
  // first-three-in-object-order filter listed Lars Ulrich articles for Joey).
  // Issue #11901: noindex articles are retired notices, never listed.
  const allArticles = Object.values(ALBUM_ARTICLES).filter(a => !a.noindex);
  const ownArticles = allArticles.filter(a => a.drummerId === localDrummer.id || a.relatedDrummerSlug === slug);
  const mentionArticles = allArticles.filter(a => !ownArticles.includes(a) && (a.relatedDrummers || []).includes(localDrummer.id));
  const relatedArticles = [...ownArticles, ...mentionArticles].slice(0, 3);

  const articlesSection = relatedArticles.length > 0
    ? `\n---\n\n## Gear Deep Dives & Articles\n\n${relatedArticles.map(a =>
        `- [${a.title}](https://metalforge.io/articles/${a.slug})${a.description ? `\n  ${a.description}` : ''}`
      ).join('\n')}\n`
    : '';

  const markdown = `# ${localDrummer.name}

**Band:** ${localDrummer.band}
**Genre:** ${localDrummer.genre}
**Country:** ${localDrummer.country}

---

## Profile

${localDrummer.name} is a professional metal drummer known for their work with ${localDrummer.band}.

For full biography, gear details, videos, and more, visit:
**[${localDrummer.name} on MetalForge](https://metalforge.io/drummer/${slug})**
${articlesSection}
---

## Quick Links

- [Full Profile](https://metalforge.io/drummer/${slug})
- [All Drummers](https://metalforge.io)
- [LLM-Optimized Data](https://metalforge.io/llms-full.txt)

---

*Last updated: ${today}*  
*Source: [MetalForge.io](https://metalforge.io)*
`;

  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
  res.setHeader('Vary', 'Accept');
  res.setHeader('x-markdown-tokens', String(estimateTokens(markdown)));
  res.status(200).send(markdown);
}
