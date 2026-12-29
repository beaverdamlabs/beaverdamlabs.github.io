import data from '../data/sticks.json';
import { longDate } from './notes';

// A label for every commit the lodge is built from, oldest first.
export function getSticks(): string[] {
  const sticks = (data.open as [string, string, string][]).map(([day, project, message]) =>
    `${message}${message.endsWith('…') ? '' : '.'} ${project[0].toUpperCase() + project.slice(1)}, ${longDate(new Date(day))}`);
  // Private work has no dates, so it is spread evenly through the pile.
  for (const [name, count] of Object.entries(data.closed)) {
    const every = (sticks.length + count) / count;
    for (let i = 0; i < count; i++) sticks.splice(Math.floor(i * every), 0, `A commit to ${name}`);
  }
  return sticks;
}
