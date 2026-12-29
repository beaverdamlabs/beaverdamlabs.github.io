import { getCollection, type CollectionEntry } from 'astro:content';
import { people } from '../data/people';

// Drafts show while running locally, never in a normal build.
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

// Every note that gets a page, unlisted ones included.
export const getNotePages = () => getCollection('notes', ({ data }) => showDrafts || !data.draft);

// The notes shown in lists.
export async function getNotes() {
  const notes = (await getNotePages()).filter(({ data }) => showDrafts || !data.unlisted);
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const byline = (note: CollectionEntry<'notes'>) =>
  note.data.authors.map((id) => people[id].name).join(' and ');

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

export const longDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

// The first paragraph as plain text.
export const opening = (note: CollectionEntry<'notes'>) =>
  (note.body ?? '').trim().split(/\n\s*\n/)[0].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ');
