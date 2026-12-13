// Interview audio recordings, served as static files from public/recordings/.
// Size and duration are read from the files at build time.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface Recording {
  /** URL path on the site. */
  href: string;
  /** File name the browser saves the download as. */
  downloadName: string;
  /** e.g. "1.4 ميغابايت" */
  size: string;
  /** e.g. "12:34" (empty if it can't be read) */
  duration: string;
}

const dir = join(process.cwd(), 'public', 'recordings');

function megabytes(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(1)} ميغابايت`;
}

/** Duration of an Ogg Opus file: last page's granule position minus pre-skip, at 48 kHz. */
function opusDuration(buf: Buffer): string {
  const head = buf.indexOf('OpusHead');
  const last = buf.lastIndexOf('OggS');
  if (head === -1 || last === -1) return '';
  const preSkip = buf.readUInt16LE(head + 10);
  const granule = Number(buf.readBigUInt64LE(last + 6));
  const seconds = Math.round((granule - preSkip) / 48000);
  if (!(seconds > 0)) return '';
  const m = Math.floor(seconds / 60);
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function load(file: string, downloadName: string): Recording {
  const buf = readFileSync(join(dir, file));
  return {
    href: `/recordings/${file}`,
    downloadName,
    size: megabytes(buf.length),
    duration: file.endsWith('.ogg') ? opusDuration(buf) : '',
  };
}

/** One recording per interview, keyed by content id. */
export const recordings: Record<string, Recording> = {
  'basketball/interview': load(
    'omar-tabsh-basketball-interview.ogg',
    'Omar Tabsh Basketball Interview - Saadeddine Majbour.ogg',
  ),
  'payments/interview': load(
    'houssam-krayem-whish-interview.ogg',
    'Houssam Krayem Whish Interview - Saadeddine Majbour.ogg',
  ),
};

/** Both recordings in one zip. */
export const recordingsZip = load('interview-recordings.zip', 'Interview Recordings - Saadeddine Majbour.zip');
