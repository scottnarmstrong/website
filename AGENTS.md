# scottnarmstrong.com

Scott Armstrong's website: a static site built with Eleventy and published by GitHub Pages.
Pushing to `main` publishes it, usually within a minute or two.

This repository is **public**. Drafts, private notes and commenters' email addresses never go in it.
Unfinished posts can sit in `drafts/`, which git ignores.

## Where things are

| To change | Edit |
|---|---|
| Papers (Papers page and the home page lists) | `content/_data/papers.yaml` |
| GitHub repositories page | `content/_data/repositories.yaml`, introduction in `text/repositories.md` |
| Number of lines of Lean at the bottom of that page | Recounted every Monday by `.github/workflows/count-lean.yml`; by hand, `npm run count-lean` |
| Home page text | `text/home.md` |
| CV, Contact | `content/cv.md`, `content/contact.md` |
| Blog posts | `content/posts/YYYY-MM-DD-short-title.md` |
| Comments | `content/_data/comments/short-title.yaml` |
| PDFs and images | `static/wp-content/uploads/YYYY/MM/`, linked as `/wp-content/uploads/YYYY/MM/name.pdf` |
| Look | `static/css/site.css`, templates in `content/_includes/` |

## Every change

1. `git pull`, then make the change.
2. `npm install` (first time only), then `npm run check`. It builds the site and fails on bad LaTeX, broken internal links and lost addresses.
3. If the change is visible, run `npm run shots` (or `npm run shots -- /cv/` for one page) and look at the desktop and phone pictures in `shots/`.
4. Show Scott what changed. When he agrees, commit and push to `main`. No pull requests.

`npm run serve` shows the site at http://localhost:8080. `npm run links` checks links to other sites.
To undo a published change: `git revert <commit>`, then push.

## Rules

- Do not change Scott's wording without asking. Point out typos; do not silently fix them.
- American spelling.
- Published addresses never change. `scripts/old-addresses.txt` lists those inherited from WordPress. If a page moves, add the old address to `content/redirects.njk`.
- Check facts at the source: take titles, authors and journal details from arXiv or the publisher, never from memory.

## Recipes

**New arXiv paper.** Add an entry at the top of `preprints` in `papers.yaml`, copying the form of its neighbors. Numbering is automatic. To feature it on the home page, add its identifier to `selected`.

**Paper or AI result?** What counts is whether Scott's name is on the paper. If it is, the paper goes in `papers.yaml`, also when it is on Hexagon (use a `Hexagon` link in place of `arXiv`). If it is not, it never goes in `papers.yaml`: list its repository under Projects in `repositories.yaml`, with `ai: Paper`. Ask Scott when in doubt.

**A preprint is published.** Move its entry to the top of `articles` (newest first), and add `journal`, `details` and a `journal` link, preferably `https://doi.org/...`. Accepted but not out: `details: to appear`.

**New repository.** Only public repositories which are Scott's or joint with him; those of coauthors alone are just linked from the paper. Add it to `repositories.yaml`, in alphabetical order: under Lean formalizations if it formalizes a paper that existed before, under Skill files if it holds skill files for agents, otherwise under Projects, and add a `Lean` link to the paper in `papers.yaml`.

**New post.** Create `content/posts/2027-01-15-short-title.md`; it appears at `/2027/01/short-title/`:

```
---
title: The title
date: 2027-01-15T10:00:00
categories:
  - Announcements
---

The first paragraph is also the excerpt on the blog page; add `summary:` above to use something else.
```

Math is LaTeX: `$...$` inline, `$$` on its own line before and after a display. Displays are numbered automatically; `\label{eq:name}` inside one and `\eqref{eq:name}` in the text make a link, and `\nonumber` drops the number. Write a dollar sign as `\$`. Styled blocks are `::: theorem`, `::: prompt` and `::: poem`, each closed by `:::`. New macros go in `lib/markdown.js`.

**New comment.** Readers send comments by email and Scott approves them. Append to the post's file in `content/_data/comments/` (create it if needed), with the next unused `id` across all files:

```
- id: 3004
  author: Name as they want it shown
  url: https://their.page     # optional
  date: 2027-01-20T09:00:00
  reply_to: 2970              # optional: id of the comment being answered
  text: |
    Markdown, with $math$.
```

Never include the sender's email address.
