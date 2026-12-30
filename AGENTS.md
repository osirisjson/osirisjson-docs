# Guidance for coding agents on OSIRIS JSON website

This repository contains the OSIRIS JSON website, <https://osirisjson.org/>.
[CONTRIBUTING.md](CONTRIBUTING.md) is the main entryt guide for humans
and agents. This file adds what an agent needs to know.

## Before you start

- Humans write the documentation. Help with checking, grammar and
  typos, and do not write whole pages. See the AI policy in
  [CONTRIBUTING.md](CONTRIBUTING.md#our-policy-on-ai-generated-content).
- Work on a branch made from `dev`, and open pull requests against `dev`.
- Ask before you commit, push, or delete files you did not create.

## How the website works

- It is a static website built with Astro and Starlight. It has no
  server code.
- The folder path in `src/content/` is the page address. For example,
  `docs/producers/installation.mdx` becomes `/docs/producers/installation/`.
  Files in `home/` are the exception: they hold the homepage and the 404
  page.
- Every section has an `index.mdx` and its own rules in
  `src/content.config.ts`.
- All sidebars are in `src/config/sidebar.ts`, and the header and
  footer links are in `src/config/nav.ts`.
- Colors and fonts are in `src/styles/tokens.css`. Do not write color
  codes anywhere else.
- All styles are in `src/styles/`. Do not use `<style>` or `style=` in
  components or pages.
- Icons come from [Lucide](https://lucide.dev/icons/), and the font is
  JetBrains Mono, with capital letters for headings. Do not load fonts
  or icons from another website.
- Use the shared components in `src/components/ui/`. They are built with
  daisyUI, and its class names start with `d-`. Run `npm run dev` and open
  `/ui/` to see them all. That page is never published.

## Naming convention

- Write OSIRIS JSON, OSIRIS JSON Producers and OSIRIS JSON Consumers.
- In code and CSS, use `osirisjson`.
- Keep the real names of repositories, commands, packages and files, such
  as `osiris-producers` and `osiris.schema.json` for the core schema.

## Do not break

- **Addresses:** when a page moves, add a redirect to `public/_redirects`
  and the old address to `scripts/old-addresses.txt`.
  Keep heading links working where you can.
- **OSIRIS JSON Core Schema:** `public/schema/` must match the
  [OSIRIS JSON repository](https://github.com/osirisjson/osiris/tree/main/schema)
  exactly. Change it there first, and never reformat the copy here.
- **Example files:** the files in `public/examples/` are published
  addresses. Do not rename or reformat them. Ask before taking any action.
- **Private information:** use synthetic RFC documentation data. Never
  add credentials, real infrastructure details or internal plans,
  including in comments.

## Check your work

Run `npm run verify`. It checks formatting, styles, color contrast, types,
the build, internal links and the Core Schema. Look at changed pages at desktop and mobile
widths. Report which checks you ran and any that failed.
