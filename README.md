# Dikesh Acharya — Digital Publication

A premium, content-first news and magazine website built with Astro and Markdown.

## Stack

- Astro 5 (static output)
- Astro Content Collections with validated frontmatter
- Custom responsive CSS
- GitHub for source control
- Cloudflare Pages for deployment

## Requirements

- Node.js 20.3+ (Node 22 LTS recommended)
- npm
- GitHub account
- Cloudflare account (for hosting)

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Astro, usually `http://localhost:4321`.

## Build and verify

```bash
npm run check
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Publish an article

Create a `.md` file in `src/content/articles/`:

```md
---
title: "Your article headline"
description: "A concise summary for search and article cards."
category: "Technology"
publishedAt: 2026-12-29
author: "Dikesh Acharya"
featured: false
tags: ["AI", "technology"]
---

Write your original, fact-checked article here.
```

Allowed category names are currently:
- Technology
- Business
- Trending
- Culture
- Nepal
- Lifestyle

The `category` value should match one of these names to appear on its category page. Set `featured: true` for the homepage lead story. Do not set `draft: true` for an article intended to publish.

Optional frontmatter:
- `updatedAt: 2026-12-30`
- `image: "/images/article-cover.webp"`
- `imageAlt: "Description of the image"`
- `readingTime: "5 min read"`

Place locally hosted images in `public/images/`. Use images you own, have licensed, or are otherwise permitted to publish. Avoid hotlinking images from other publishers.

## GitHub setup

1. Create a new empty GitHub repository named `dikeshacharya-news`.
2. Extract this project and open a terminal in its folder.
3. Run:

```bash
git init
git add .
git commit -m "Initial publication website"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/dikeshacharya-news.git
git push -u origin main
```

Replace `YOUR-GITHUB-USERNAME` with your GitHub username.

## Cloudflare Pages deployment

1. Sign in to Cloudflare and open **Workers & Pages**.
2. Choose **Create application → Pages → Connect to Git**.
3. Select the `dikeshacharya-news` GitHub repository.
4. Set framework preset to **Astro** (or None if Astro is not offered).
5. Build command: `npm run build`
6. Build output directory: `dist`
7. Save and deploy.
8. In the Pages project, open **Custom domains** and add `dikeshacharya.com.np`.
9. Follow Cloudflare's exact DNS instructions. Do not delete existing email/MX records if the domain uses email.

DNS and domain registrar changes are not performed by this code package.

## Before launch checklist

- [ ] Replace the sample articles with original, fact-checked stories.
- [ ] Replace `hello@dikeshacharya.com.np` with a real monitored contact address.
- [ ] Review and complete the starter privacy policy and terms for your actual services and jurisdictions.
- [ ] Add a real editorial team/author profile and verifiable contact details.
- [ ] Add a sitemap and robots.txt (recommended next implementation step).
- [ ] Set up Google Search Console and verify the domain.
- [ ] Configure analytics only after reviewing privacy and consent requirements.
- [ ] Apply to AdSense only when the site has useful original content and is ready.
- [ ] Add ad slots only after approval; do not click your own ads.
- [ ] Clearly disclose affiliate links near recommendations.

## Important editorial workflow

This starter is intentionally **not an auto-publishing scraper**. Use AI for research support, outlining and editing, then verify facts against primary or reputable sources, add original context, check all links and publish only after human review.
