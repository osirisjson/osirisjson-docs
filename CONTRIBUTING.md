# Contributing to the OSIRIS JSON website

Welcome, and thank you for considering helping!
This repository contains the OSIRIS JSON website and its documentation.
You don't need to know the whole project to contribute: fixing a typo or
an unclear sentence, translations, are examples of a great first step.

This guide takes you from your first look at the repository to your
first pull request.

## Choose how to help

| I want to...                               | Start here                                                                                                                          |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Ask a question or discuss an idea          | [GitHub Discussions](https://github.com/orgs/osirisjson/discussions)                                                                |
| Report a problem or suggest an improvement | [Open an issue](https://github.com/osirisjson/osirisjson-docs/issues/new/choose)                                                    |
| Fix a typo, a link or a short passage      | [Edit it on GitHub](#make-a-small-edit-on-github)                                                                                   |
| Add a page or change the design            | Open an issue or discussion first, then [set up the website](#set-up-the-website-on-your-computer)                                  |
| Find something to work on                  | [Issues marked "good first issue"](https://github.com/osirisjson/osirisjson-docs/issues?q=is%3Aopen+label%3A%22good+first+issue%22) |
| Report a security vulnerability            | [Report it privately](https://github.com/osirisjson/osirisjson-docs/security/advisories/new), never in a public issue               |

## Make a small edit on GitHub

You only need a GitHub account.

1. Open the page on the website and select **Edit page**, or find the
   file under [`src/content/docs/`](https://github.com/osirisjson/osirisjson-docs/tree/dev/src/content/docs)
   on the `dev` branch.
2. Make your change. GitHub offers to create a fork, which is your own
   copy of the repository.
3. Propose the change and open a pull request to the **`dev`** branch.

## Set up the website on your computer

You need [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org/).
The recommended Node.js version is in [`.nvmrc`](.nvmrc). If you use
[nvm](https://github.com/nvm-sh/nvm), `nvm install` selects it for you.

1. [Fork the repository](https://github.com/osirisjson/osirisjson-docs/fork)
   and clear **Copy the `main` branch only**, because you need `dev` too.

2. Clone your fork, replacing `YOUR-USERNAME`:

   ```bash
   git clone https://github.com/YOUR-USERNAME/osirisjson-docs.git
   cd osirisjson-docs
   git remote add upstream https://github.com/osirisjson/osirisjson-docs.git
   git fetch upstream
   ```

3. Create a branch from `dev`, with a short name that describes your change:

   ```bash
   git switch --no-track -c feature/my-change upstream/dev
   ```

4. Install the dependencies and start the website:

   ```bash
   npm ci
   npm run dev
   ```

5. Open the address shown in the terminal, usually <http://localhost:4321/>.
   The page updates when you save a file.

If the website does not start, check that you are in the folder that
contains `package.json`. If a page looks out of date, stop the server
with `Ctrl+C` and run `npm run dev -- --force`.

## Find your way around

The website is built with [Astro](https://astro.build/) and
[Starlight](https://starlight.astro.build/). Most pages are MDX files,
which are Markdown files that can also use components.

| Path                              | What it contains                                                |
| --------------------------------- | --------------------------------------------------------------- |
| `src/content/docs/`               | OSIRIS JSON Documentation                                       |
| `src/content/home/`               | The OSIRIS JSON homepage and the 404 page                       |
| `src/content/` (other folders)    | The other sections of the OSIRIS JSON website, one folder each              |
| `src/assets/`                     | Images used in pages                                            |
| `src/components/`                 | Header, footer, sidebar and other interface parts               |
| `src/config/sidebar.ts`           | The sidebar menu, and the order of previous and next page links |
| `src/config/nav.ts`               | Links in the header menu and the footer                         |
| `src/styles/tokens.css`           | Colors and fonts                                                |
| `src/styles/osirisjson-theme.css` | Layout and the look of each page                                |
| `src/components/ui/`              | Shared components. See them at `/ui/` during `npm run dev`      |
| `public/`                         | Files published unchanged, such as icons and JSON examples      |
| `astro.config.mjs`                | Site settings                                                   |

A file's path gives you its address in lowercase. For example,
`src/content/docs/introduction/welcome.mdx` becomes
`/docs/introduction/welcome/`.

## Edit or add a page

Write in English, in clear and direct sentences. The [style guide](https://docs.osirisjson.org/community/style-guidelines/introduction/)
covers wording and formatting, and the [components guide](https://docs.osirisjson.org/community/style-guidelines/components/)
shows how to add notes, steps, cards and tabs.

Every page starts with a short block of information:

```yaml
---
title: 'Page title'
description: 'One or two sentences about what the reader will learn.'
lastUpdated: 2026-01-31T10:00:00Z
---
```

Update `lastUpdated` when you change more than a typo.

To add a page:

1. Create the file under `src/content/docs/`, using lowercase words
   separated by hyphens, such as `my-new-page.mdx`.
2. Add the page to `src/config/sidebar.ts`. Without this, the page
   exists but does not appear in the menu.
3. Link to other pages by their address, such as
   `/docs/introduction/welcome/`.

If you move or rename a page, redirect its old address in
`public/_redirects` and add it to `scripts/old-addresses.txt`.

Use made-up data in examples and screenshots. Never include real
hostnames, IP addresses, serial numbers, credentials or customer names.

## Check your work

Look at your page in the browser at desktop and mobile widths.
Then stop the server and run:

```bash
npm run verify
```

This checks formatting and types, builds the website, looks for broken
internal links, tests that old addresses still work and compares the
Core Schema with the [OSIRIS JSON repository](https://github.com/osirisjson/osiris/tree/main/schema),
which is its source. You need an internet connection for that last step.
If only the formatting check fails, run `npm run format` and try again.

We also recommend a scan for passwords and keys before each push.
Install [gitleaks](https://github.com/gitleaks/gitleaks#installing), then
turn the scan on once in your copy of the repository:

```bash
git config core.hooksPath .githooks
```

GitHub runs the same scan automatically on every pull request.

## Open your pull request

1. Commit your change with a short message that says what it does, such
   as `docs: clarify the installation steps`. We use [Conventional Commits](https://www.conventionalcommits.org/):
   start with `docs:` for content, `feat:` for something new or `fix:`
   for a correction.

2. Push your branch:

   ```bash
   git push -u origin feature/my-change
   ```

3. Open a pull request on GitHub and choose **`dev`** as the base branch.
   GitHub suggests `main` by default, which is only for the published
   website.

4. Fill in the template. It asks what changed, why, and how you checked
   it.

The same checks then run on GitHub. For a first contribution, a
maintainer may need to start them. A [maintainer](MAINTAINERS.md)
reviews your pull request and may suggest changes, which you can push to
the same branch. We maintain the project alongside other commitments, so
a reply can take some time.

Not sure about something? Open a draft pull request or ask in
[GitHub Discussions](https://github.com/orgs/osirisjson/discussions).

## Our policy on AI-generated content

While we fully support using AI tools for content validation, grammar
checking and typo fixes, **we require the core documentation to be authored by humans.**
Please do not submit pull requests containing documentation generated
entirely from scratch by large language models.

## Community and licences

Everyone taking part is expected to follow our [Code of Conduct](https://github.com/osirisjson/osiris/blob/main/CODE_OF_CONDUCT.md).
Documentation is published under [CC BY 4.0](LICENSE), code examples
under the [MIT License](LICENSE-CODE) and the source code written for this
website under the [Apache License 2.0](LICENSE-APACHE). Astro, Starlight
and other packages keep their own licences. By contributing, you agree that
your work is shared under the licence that applies to it.
