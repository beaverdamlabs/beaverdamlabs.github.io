// Collects the lab's commits for the lodge on Home, into src/data/sticks.json.
// Private projects only ever add to the count: no messages and no dates are saved.
// Usage: GITHUB_TOKEN=... pnpm sticks     Without access to a private project, its last count is kept.
import { readFile, writeFile } from 'node:fs/promises';

const ORG = 'beaverdamlabs', FILE = 'src/data/sticks.json';
const PUBLIC = { stargazr: 'stargazr', aislepath: 'aislepath', 'beaverdamlabs.github.io': 'this site' };
const PRIVATE = { tattoo: 'tattoo' };
const headers = { accept: 'application/vnd.github+json', ...(process.env.GITHUB_TOKEN && { authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) };

async function commits(repo) {
  const all = [];
  for (let page = 1; ; page++) {
    const r = await fetch(`https://api.github.com/repos/${ORG}/${repo}/commits?per_page=100&page=${page}`, { headers });
    if (!r.ok) throw new Error(`${repo}: ${r.status}`);
    const batch = await r.json();
    all.push(...batch);
    if (batch.length < 100) break;
  }
  return all.filter((c) => c.parents.length < 2 && !/bot\b/i.test(c.author?.login ?? c.commit.author.name));
}
const day = (iso) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
const tidy = (message) => {
  const line = message.split('\n')[0].replace(/^\w+(\([^)]*\))?!?: /, '').replace(/ \(#\d+\)$/, '');
  const text = line[0].toUpperCase() + line.slice(1);
  return text.length > 64 ? text.slice(0, 63).trimEnd() + '…' : text;
};

const old = JSON.parse(await readFile(FILE, 'utf8').catch(() => '{"open":[],"closed":{}}'));
const open = [], closed = { ...old.closed };
for (const [repo, name] of Object.entries(PUBLIC))
  for (const c of await commits(repo)) open.push([day(c.commit.author.date), name, tidy(c.commit.message)]);
for (const [repo, name] of Object.entries(PRIVATE)) {
  try { closed[name] = (await commits(repo)).length; } catch (e) { console.warn(`Keeping the last count for ${name} (${e.message})`); }
}
open.reverse().sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
await writeFile(FILE, JSON.stringify({ open, closed }, null, 1) + '\n');
console.log(`${open.length} open commits, closed: ${JSON.stringify(closed)}`);
