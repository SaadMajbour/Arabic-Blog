// Content-integrity check: the words on each built page must equal the words of
// the original .docx (pandoc plain-text output), with only << >> -> « » applied.
// Usage: npm run build && PANDOC=/path/to/pandoc npm run verify:text
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pandoc = process.env.PANDOC || 'pandoc';

const map = {
  'Feature Story - Youth Baskteball - Saadeddine Majbour.docx': 'basketball/feature',
  'Interview - Youth Basketball - Saadeddine Majbour.docx': 'basketball/interview',
  'Feature Story - Whish - Saadeddine Majbour.docx': 'payments/feature',
  'Interview - Whish - Saadeddine Majbour.docx': 'payments/interview',
};

const quotes = (s) =>
  s.replace(/>>>/g, '›»').replace(/<<</g, '«‹').replace(/<</g, '«').replace(/>>/g, '»').replace(/</g, '‹').replace(/>/g, '›');

const words = (s) => s.split(/\s+/).filter(Boolean);

const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

let failed = false;
for (const [docx, id] of Object.entries(map)) {
  const plain = execFileSync(pandoc, [join(root, 'source', docx), '-f', 'docx', '-t', 'plain', '--wrap=none'], { encoding: 'utf8' });
  // list bullets are layout, not words
  const expected = words(quotes(plain.replace(/^\s*-\s+/gm, '')));

  const html = readFileSync(join(root, 'dist', id, 'index.html'), 'utf8');
  const title = html.match(/<h1 class="article-title">([\s\S]*?)<\/h1>/)[1];
  let prose = html.match(/<div class="prose">([\s\S]*?)<\/div>\s*<footer class="article-end">/)[1];
  prose = prose.replace(/<aside class="pullquote"[\s\S]*?<\/aside>/g, ''); // decorative duplicate
  const rendered = words(decode((title + ' ' + prose).replace(/<[^>]+>/g, ' ')));

  const n = Math.max(expected.length, rendered.length);
  let firstDiff = -1;
  for (let i = 0; i < n; i++) if (expected[i] !== rendered[i]) { firstDiff = i; break; }

  if (firstDiff === -1) {
    console.log(`OK    ${id}  (${rendered.length} words identical)`);
  } else {
    failed = true;
    console.log(`DIFF  ${id}  at word ${firstDiff}`);
    console.log('  source  :', expected.slice(Math.max(0, firstDiff - 3), firstDiff + 6).join(' '));
    console.log('  rendered:', rendered.slice(Math.max(0, firstDiff - 3), firstDiff + 6).join(' '));
  }
}
process.exit(failed ? 1 : 0);
