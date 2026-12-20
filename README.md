# Efficient Ape Creations — Website & Plugin Storefront

Static blog, technical devlog, and VST3 plugin storefront for **Efficient Ape Creations**, built with **Astro**, **TypeScript**, **Tailwind CSS**, and **MDX**.

- **GitHub:** https://github.com/efficient-ape-creations
- **Gumroad Store:** https://efficientapecreations.gumroad.com/
- **Ko-fi:** https://ko-fi.com/efficientapecreations

---

## 1. Run Locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

To run the full TypeScript/Astro type check and production static build:

```bash
npm run build
npm run preview
```

---

## 2. Add or Update Content

### Adding a New Plugin

1. Create a new file in `src/content/plugins/<your-plugin-slug>.mdx`.
2. Fill in the frontmatter schema:

```yaml
---
title: "My Plugin Name"
tagline: "One-sentence pitch explaining what it does in Ableton Live."
status: "coming-soon" # Change to "available" when ready to sell
price: "$15"
format: "VST3 (Windows 64-bit, AVX2)"
gumroadUrl: "https://efficientapecreations.gumroad.com/" # Swap to https://efficientapecreations.gumroad.com/l/<slug> for in-page overlay checkout
kofiUrl: "https://ko-fi.com/efficientapecreations"
features:
  - "Low-latency native Rust DSP"
  - "Works in Ableton Live 10.1+ including Intro and Lite"
  - "GPLv3 with full source included"
dryAudio: "/audio/my-plugin-dry.mp3" # Optional — omit to show the Web Audio demo synth
wetAudio: "/audio/my-plugin-wet.mp3" # Optional — must be same length & aligned with dryAudio
featured: true
version: "v1.0.0"
category: "Audio Effect"
latency: "Zero Latency"
---

Long-form overview, routing guide, and changelog in Markdown / MDX.
```

- **Gumroad Overlay Checkout:** When `status` is `"available"` and `gumroadUrl` points to an individual product link (`https://efficientapecreations.gumroad.com/l/<product>`), the Buy button automatically opens Gumroad's in-page overlay checkout.
- **Audio A/B Demos:** Place aligned `.mp3` or `.wav` files in `public/audio/` and reference them with leading slashes (e.g. `dryAudio: "/audio/audio-to-midi-dry.mp3"`). If omitted, `AudioABPlayer` automatically renders an interactive Web Audio API preview tone.

### Adding a New MDX Devlog Post

1. Create a new file in `src/content/blog/<post-slug>.mdx`.
2. Add frontmatter and optional components like `AudioABPlayer`:

```mdx
---
title: "Measuring Pitch Tracking Latency in Rust"
pubDate: 2026-12-28
description: "How we benchmarked onset accuracy before opening Ableton Live."
tags: ["devlog", "dsp", "rust"]
draft: false
---

import AudioABPlayer from '../../components/AudioABPlayer.astro';

Write your devlog here with syntax-highlighted code blocks and inline audio demos:

<AudioABPlayer
  title="Dry Guitar vs. Tracked Synth"
  dryAudio="/audio/guitar-dry.mp3"
  wetAudio="/audio/guitar-wet.mp3"
/>
```

Set `draft: true` while writing to hide the post from production pages.

---

## 3. Push to GitHub & Deploy

### Push to GitHub (`efficient-ape-creations`)

Create an empty repository named **`efficient-ape-creations.github.io`** under `https://github.com/efficient-ape-creations` (so the site serves cleanly at `https://efficient-ape-creations.github.io/`), then run these commands inside this `site/` directory:

```bash
git remote add origin https://github.com/efficient-ape-creations/efficient-ape-creations.github.io.git
git branch -M main
git push -u origin main
```

In your GitHub repository settings:
1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Every push to `main` automatically runs `.github/workflows/deploy.yml` and publishes `dist/`.

### Deploying on Cloudflare Pages (Optional Alternative)

`astro.config.mjs` outputs standard static files with zero platform lock-in:
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** `22`
