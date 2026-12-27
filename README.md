# andreasostlin.com

Personal site for Andreas Östlin, in English and Swedish. Built with Jekyll and
hosted on GitHub Pages: push to `main` and GitHub builds and publishes it. No
build step, Actions workflow or extra plugins are needed.

## Where things live

| What | Where |
| --- | --- |
| Contact details and profile links | `_data/profile.yml` |
| CV | `_data/cv.yml` |
| Projects | `_data/projects.yml` |
| Books | `_data/books.yml` |
| Talks and publications | `_data/talks.yml`, `_data/publications.yml` |
| Menu labels, headings, buttons | `_data/i18n.yml` |
| Blog posts | `_posts/en/` and `_posts/sv/` |
| Page titles and addresses | `pages/en/` and `pages/sv/` |
| Design | `assets/css/main.css` (colours and fonts are at the top) |

Almost every text in `_data/` has an `en:` and an `sv:` version side by side.

## Languages

English pages live at `/…` and Swedish pages at `/sv/…` with the same path, so
the EN/SV switch in the header always leads to the same page in the other
language. The choice is remembered in the browser; first-time visitors with a
Swedish browser start on the Swedish version.

## Writing a blog post

Add a file named `YYYY-MM-DD-my-slug.md` to `_posts/en/`:

```markdown
---
title: "My title"
date: 2026-01-31
tags: [AI, Writing]
summary: "One sentence shown in the post lists."
description: "One sentence for search engines and link previews."
---

Text in Markdown.
```

For the Swedish version, add a file with the **same file name** to `_posts/sv/`.
A post that exists in only one language still works, but the language switch on
it will lead to a 404, so it is best to publish both.

## Running locally

```bash
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

## Credits

Fonts: Schibsted Grotesk and Literata, both under the SIL Open Font License and
served from `assets/fonts/` (no requests to third parties).
