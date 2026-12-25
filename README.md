# SAKHASHMI

![GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-101C2C) ![Jekyll](https://img.shields.io/badge/built%20with-Jekyll-D9AD55) ![Q1 2027](https://img.shields.io/badge/90--Day%20Run-Q1%202027-19B7A5)

**Building the future, together.** The website and blog of SAK Hashmi: AI, learning, ventures and human potential.

## What is it?

This is the home of the SAKHASHMI brand on the web. It tells visitors who I am, why I do this work and what we're building. It guides members of the Q1 2027 90-Day Run and partners in the 50 Ventures Initiative, and it grows traffic through a blog.

## Features

- Home, About, 90-Day Run, Ventures, Blog and Join pages
- A blog written in Markdown, with an RSS feed (`/feed.xml`)
- Search-friendly by default: page titles, descriptions, social cards and `sitemap.xml`
- One join form for the 90-Day Run, venture partners, classes, projects and hellos
- Form entries go to my Lead Register Google Sheet, and visitors get a ready WhatsApp message
- Brand colours and fonts: Midnight Navy, Champagne Gold, Ivory White, Electric Teal; Manrope and Inter
- No build step for you: GitHub Pages builds it on every push

## Demo

Live at **https://sakhi-pk.github.io/sakhashmi** once published.

## Quick start

1. Edit any page on GitHub, or clone the repo.
2. Push to `main`. GitHub Pages rebuilds the site in about a minute.
3. To preview on your own computer:

```bash
gem install jekyll jekyll-feed jekyll-sitemap jekyll-seo-tag
JEKYLL_NO_BUNDLER_REQUIRE=true jekyll serve
```

Then open http://localhost:4000/sakhashmi/.

## Write a blog post

Add a file to `_posts/` named `YYYY-MM-DD-short-title.md`:

```markdown
---
layout: post
title: "Your post title"
lede: "One line that makes people want to read."
description: "One sentence for Google and social cards."
category_label: Lessons
date: 2027-01-05 10:00:00 +0500
---

Short sentences. Ten words at most.
Hook first, then the lesson, then the call to join the Run.
```

A post dated in the future stays hidden until that date has passed and the site rebuilds.

## Connect the join form to the Lead Register

1. Open the Lead Register sheet, then Extensions, then Apps Script.
2. Paste the v2 lead register script, run `setup()` and allow access.
3. Deploy as a web app: execute as me, anyone can access. Copy the `/exec` URL.
4. Paste it into `LEADS_ENDPOINT` at the top of `assets/js/site.js` and push.

Until then the form still works. It opens WhatsApp with the visitor's details filled in.

## Screenshot

Coming with the first published version.

## Contributing

Spotted a typo or a broken link? Open an issue or message me on LinkedIn.

## Hosted

Hosted free on GitHub Pages. A custom domain can be added later in Settings, then Pages.

## Community

Join the Q1 2027 90-Day Run: https://sakhi-pk.github.io/sakhashmi/90-day-run.html

## Integrations

- Google Sheets and Apps Script for the Lead Register
- WhatsApp for replies and payment confirmation
- StrengthMap, the free niche assessment: https://sakhi-pk.github.io/Niche-selcetion-4-Linkedin/

## Philosophy

Learn. Build. Execute. Teach. Lead. Own your platform, share what you learn and build in public.

## Free and paid

The website, blog and StrengthMap are free. The 90-Day Run and some programs are paid. Prices are on their pages.

## Contributors

SAK Hashmi.

## License

© SAK Hashmi. All rights reserved. Text, photos and brand marks may not be reused without permission.
