# jennetadeo.com

My personal blog, built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Writing a post

Add a Markdown file to `src/content/posts/`, e.g. `my-post.md`:

```markdown
---
title: "Post title"
description: "One-line summary shown on the home page"
pubDate: 2026-12-01
image: /images/my-post/cover.png   # optional: picture shown when the link is shared
imageAlt: "What the picture shows"
draft: true
---

Post content here.
```

Posts with `draft: true` aren't built into the site. Note the repo is public, so the file itself is still visible on GitHub; keep unreviewed drafts out of the repo.

Put images in `public/images/` and reference them as `/images/name.png`. For the link preview `image`, pick a wide picture, about 1200×630; Facebook and Reddit crop others.

## Running locally

```sh
npm install
npm run dev
```

Then open http://localhost:4321.

## Publishing

Pushing to `main` builds and deploys the site automatically (see `.github/workflows/deploy.yml`).
