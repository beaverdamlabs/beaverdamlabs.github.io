# beaverdam-labs.github.io

The site for Beaver Dam Labs. Static pages built with [Astro](https://astro.build).
The design rules are in [DESIGN.md](DESIGN.md).

## Run it

Needs Node 22.23.4 or newer, and pnpm.

```sh
pnpm install
pnpm dev        # local site, with drafts showing
pnpm build      # builds to dist/
```

## Add a project

Add an entry to `src/data/projects.yaml`. Home lists the active ones; Projects lists all.

## Write a note

Add a Markdown file to `src/notes/`. The file name becomes the address.

```md
---
title: "A title"
summary: "One line on what it is about"
date: 2026-12-29
authors: [vasu, shravan]
draft: true
---

Write here.
```

Drafts only show in `pnpm dev`. Delete the `draft` line to publish. Notes appears in the
menu once at least one note is published.

## Edit the About page

Names and bios are in `src/data/people.ts`. The rest is in `src/pages/about.astro`.

## Check it

```sh
pnpm exec playwright install chromium   # once
pnpm build
pnpm check        # screenshots, accessibility, keyboard, links; saves to .check/
pnpm lighthouse   # Lighthouse on each page
```

## Deploy

Pushing to `main` builds and deploys through GitHub Actions. In the repository settings,
set Pages > Source to "GitHub Actions" once.
