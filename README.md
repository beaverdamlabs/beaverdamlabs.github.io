# beaverdamlabs.github.io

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

Add an entry to `src/data/projects.yaml`. Home lists the active and shipped ones, except those with
`home: false`; Projects lists all.

## The lodge

The lodge on Home has one stick for every commit, leaving out merges and bots.
`scripts/sticks.mjs` collects the commits into `src/data/sticks.json`, and runs on
every deploy and once a day. Private projects only add to the count: their messages and
dates are never saved. Counting them needs a `LAB_TOKEN` secret, a fine-grained token with
read-only access to their contents; without it, the saved count is used.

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

- `draft: true`: only shows in `pnpm dev`.
- `unlisted: true`: online, but only for people with the link.
- Neither line: published and listed. Notes joins the menu with the first one.

This repository is public, so anything pushed here can be read, drafts included.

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
