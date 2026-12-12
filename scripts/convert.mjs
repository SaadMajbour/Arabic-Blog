// Converts the four .docx sources in ./source into Markdown content files.
// Run locally (needs pandoc): `npm run convert`  (or PANDOC=/path/to/pandoc npm run convert)
// The Arabic text is copied verbatim; see scripts/rtl-quotes.lua for the only
// transformation applied (<< >> -> « »).
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pandoc = process.env.PANDOC || 'pandoc';
const filter = join(root, 'scripts', 'rtl-quotes.lua');

const AUTHOR = 'سعد الدين مجبور';

const pieces = [
  {
    file: 'Feature Story - Youth Baskteball - Saadeddine Majbour.docx',
    out: 'basketball/feature.md',
    type: 'feature',
    dossier: 'basketball',
    order: 1,
  },
  {
    file: 'Interview - Youth Basketball - Saadeddine Majbour.docx',
    out: 'basketball/interview.md',
    type: 'interview',
    dossier: 'basketball',
    order: 2,
  },
  {
    file: 'Feature Story - Whish - Saadeddine Majbour.docx',
    out: 'payments/feature.md',
    type: 'feature',
    dossier: 'payments',
    order: 1,
  },
  {
    file: 'Interview - Whish - Saadeddine Majbour.docx',
    out: 'payments/interview.md',
    type: 'interview',
    dossier: 'payments',
    order: 2,
  },
];

const yamlString = (s) => JSON.stringify(s); // JSON strings are valid YAML

for (const p of pieces) {
  const src = join(root, 'source', p.file);
  const md = execFileSync(
    pandoc,
    [src, '-f', 'docx', '-t', 'commonmark', '--wrap=none', '--lua-filter', filter],
    { encoding: 'utf8' },
  ).replace(/\r\n/g, '\n');

  // First paragraph of every document is the bold headline.
  const [first, ...rest] = md.trim().split('\n\n');
  const title = first.replace(/^\*\*|\*\*$/g, '').replace(/\\(.)/g, '$1').trim();
  const body = rest.join('\n\n').trim() + '\n';

  if (/[<>]|�/.test(body + title)) {
    throw new Error(`Leftover angle bracket or replacement char in ${p.out}`);
  }

  const fm = [
    '---',
    `title: ${yamlString(title)}`,
    `type: ${p.type}`,
    `dossier: ${p.dossier}`,
    `author: ${yamlString(AUTHOR)}`,
    `order: ${p.order}`,
    '---',
    '',
  ].join('\n');

  const dest = join(root, 'src', 'content', 'articles', p.out);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, fm + body, 'utf8');
  console.log(`wrote ${p.out}  —  ${title}`);
}
