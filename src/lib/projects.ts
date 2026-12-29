import { getCollection } from 'astro:content';
import source from '../data/projects.yaml?raw';

// Astro returns entries by id. This puts them back in the order of the file.
const order = [...source.matchAll(/^- id: *(\S+)/gm)].map((m) => m[1]);

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}
