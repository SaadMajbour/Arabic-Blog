import type { CollectionEntry } from 'astro:content';

type Article = CollectionEntry<'articles'>;

/** Plain paragraphs of the Markdown body (list items and bold-only lines skipped). */
function paragraphs(body: string): string[] {
  return body
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter((b) => b && !b.startsWith('- ') && !/^\*\*[^*]+\*\*$/.test(b))
    .map((b) => b.replace(/\*\*/g, ''));
}

/** Whole sentences from the opening paragraph, up to roughly `max` characters. Verbatim, never cut mid-sentence. */
export function excerpt(entry: Article, max = 260): string {
  const first = paragraphs(entry.body ?? '')[0] ?? '';
  const sentences = first.match(/[^.؟!]+[.؟!]+(?:\s|$)|[^.؟!]+$/g) ?? [first];
  let out = '';
  for (const s of sentences) {
    if (out && (out + s).length > max) break;
    out += s;
  }
  return out.trim();
}

/** Short description for <meta>; may be shortened with an ellipsis. */
export function metaDescription(entry: Article): string {
  const text = excerpt(entry, 155);
  if (text.length <= 160) return text;
  const cut = text.slice(0, 155);
  return cut.slice(0, cut.lastIndexOf(' ')) + '…';
}

/** Value of a header line in an interview, e.g. field('اسم الضيف'). */
export function interviewField(entry: Article, label: string): string {
  const line = (entry.body ?? '').split('\n').find((l) => l.includes(`**${label}:**`));
  return line ? line.split(':**')[1].trim() : '';
}

/** Guest name = the part of «اسم الضيف» before the first comma. */
export function guestName(entry: Article): string {
  return interviewField(entry, 'اسم الضيف').split('،')[0].trim();
}

/**
 * Word count of the whole piece as written in the .docx (title, interview
 * header, intro, questions and answers), split on spaces like Word does.
 */
export function wordCount(entry: Article): number {
  const body = (entry.body ?? '').replace(/^\s*- /gm, '').replace(/\*\*/g, '');
  const text = `${entry.data.title} ${body}`;
  return text.split(/\s+/).filter(Boolean).length;
}

export const articleUrl = (entry: Article) => `/${entry.id}/`;
