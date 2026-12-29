import { getCollection, type CollectionEntry } from 'astro:content';
import { people } from '../data/people';

// Drafts show while running locally, never in a normal build.
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export async function getNotes() {
  const notes = await getCollection('notes', ({ data }) => showDrafts || !data.draft);
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const byline = (note: CollectionEntry<'notes'>) =>
  note.data.authors.map((id) => people[id].name).join(' and ');

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

export const longDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
