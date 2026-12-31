// Only count parenthetical lists with an explicit bass size and tom sizes.
// An unquoted year or a piece count in a description is not a shell size.
const size = /\b\d{1,2}(?:"?\s*[x×]\s*\d{1,2}"?|")/gi;

function explicitShellCounts(text) {
  const match = text.match(/\((?=[^)]*\bbass\b)(?=[^)]*\b(?:toms?|floor)\b)([^)]*)\)/i);
  if (!match) return null;
  const detail = match[1];
  // Each size followed by "bass" gets its own quantity. Eloy's two
  // differently sized pairs would otherwise count as two kicks and a tom.
  const kicks = new RegExp(String.raw`\b(two\s+)?${size.source}\s+bass\b(?:\s+drums?)?(?:\s*[x×]\s*(\d+)\b)?`, 'gi');
  let bassCount = 0;
  let invalid = false;
  const remaining = detail.replace(kicks, (_, two, qty) => {
    if ((two && qty) || qty === '0') invalid = true;
    bassCount += two ? 2 : Number(qty ?? 1);
    return '';
  });
  const tomCount = (remaining.match(size) || []).length;
  if (invalid || /\bbass\b|\bsnare\b/i.test(remaining) || !bassCount || !tomCount) return null;
  return { bassCount, tomCount };
}

module.exports = { explicitShellCounts };
