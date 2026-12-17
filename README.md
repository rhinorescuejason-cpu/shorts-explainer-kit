# Shorts Explainer Kit (`shorts-explainer-kit`)

[![CI](https://github.com/rhinorescuejason-cpu/shorts-explainer-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/rhinorescuejason-cpu/shorts-explainer-kit/actions/workflows/ci.yml)
[![GitHub stars](https://img.shields.io/github/stars/rhinorescuejason-cpu/shorts-explainer-kit?style=social)](https://github.com/rhinorescuejason-cpu/shorts-explainer-kit/stargazers)
[![Live 9:16 Demo](https://img.shields.io/badge/Live_Demo-Interactive_9:16_Gallery-0071e3)](https://rhinorescuejason-cpu.github.io/shorts-explainer-kit/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

![Shorts Explainer Kit Preview](assets/demo-preview.svg)

> **[▶ Try All 6 Animated 9:16 Scenes Live in Your Browser (Interactive Safe-Zone Gallery)](https://rhinorescuejason-cpu.github.io/shorts-explainer-kit/)** — switch scenes, replay animations, and toggle the red dashed YouTube Shorts / TikTok / Reels safe-zone guide with zero install.

> **Zero-dependency `1080×1920` (9:16) HTML/CSS/JS animated explainer video scenes** with strict **YouTube Shorts, TikTok & Instagram Reels safe-zone locks** — built for **HyperFrames**, **Playwright**, **Claude Code**, **Codex**, and **Cursor**.

No React bundler, no 500MB `node_modules`, no remote CDN fonts that break offline rendering. Every scene is a single standalone `.html` file you can preview immediately in [`index.html`](index.html) or hand directly to an AI coding agent with [`skills/shorts-explainer-kit/SKILL.md`](skills/shorts-explainer-kit/SKILL.md).

---

## Why This Exists

HTML-to-video workflows (like **HyperFrames** and **Playwright** screen capture) let AI agents generate crisp motion graphics in seconds—but default `16:9` explainer templates break on vertical short-form platforms where the TikTok right-rail icons, YouTube Shorts bottom captions, and Reels top bar overlap key visuals.

Every template in `shorts-explainer-kit` enforces a single cross-platform safe box:

| Canvas Property | Exact Value | Why |
| --- | --- | --- |
| Viewport | `1080px × 1920px` (9:16) | Native Full HD vertical Shorts/TikTok/Reels |
| Top Margin | `269px` (`14%`) | Clears status bar, Following/For You tabs, Shorts header |
| Bottom Margin | `460px` (`24%`) | Clears channel handle, caption block, sound ticker, progress bar |
| Left Margin | `48px` | Clean editorial breathing room |
| Right Margin | `184px` (`17%`) | Clears Like, Comment, Bookmark, Share & Audio disc stack |
| **Safe Content Box** | **`848px × 1191px`** | Guaranteed visible across Shorts, TikTok, and Reels |

---

## Included 9:16 Scene Templates

| # | File | Pattern | Ideal Use Case |
| --- | --- | --- | --- |
| 01 | [`scenes/01-price-cliff-chart.html`](scenes/01-price-cliff-chart.html) | Animated SVG step chart | Token cliff warnings, SaaS vs API pricing breakdowns |
| 02 | [`scenes/02-terminal-typewriter.html`](scenes/02-terminal-typewriter.html) | macOS terminal typewriter | CLI, MCP server, and FFmpeg pipeline demos |
| 03 | [`scenes/03-verdict-split-card.html`](scenes/03-verdict-split-card.html) | Split Option A vs B verdict | Side-by-side tool comparisons & trade-off cards |
| 04 | [`scenes/04-pipeline-steps-reveal.html`](scenes/04-pipeline-steps-reveal.html) | Staggered 4-step workflow | Checklists, post-production steps, tutorials |
| 05 | [`scenes/05-bar-race-benchmark.html`](scenes/05-bar-race-benchmark.html) | Animated horizontal bar race | Speed, cost, or token reduction comparisons |
| 06 | [`scenes/06-dual-speaker-quote.html`](scenes/06-dual-speaker-quote.html) | Dual-speaker quote + waveform | Audio-only podcast clips & commentary Shorts |

---

## Quick Start

### 1. Preview All 6 Scenes Locally (Zero Install)
Open `index.html` directly in your browser (or serve locally with `npx serve .` / `python3 -m http.server 8080`) to switch scenes, replay animations, and toggle the red dashed `848×1191` safe-zone guide.

### 2. Verify Safe-Zone & Asset Integrity
```bash
npm test
```

### 3. Drop Into Claude Code / Codex / Cursor as an Agent Skill
```bash
mkdir -p .claude/skills/shorts-explainer-kit
cp skills/shorts-explainer-kit/SKILL.md .claude/skills/shorts-explainer-kit/SKILL.md
```

### 4. Record to Vertical MP4 (Example with Playwright + FFmpeg)
Capture any scene at `viewport: { width: 1080, height: 1920 }` and encode cleanly for mobile uploads:
```bash
ffmpeg -n -i raw_capture.webm -c:v libx264 -pix_fmt yuv420p -r 30 -movflags +faststart renders/scene_01_1080x1920.mp4
```

---

## Companion Open-Source Video Tools (by [ShortsCutAI](https://shortscutai.com))

- **[`video-contact-sheet-mcp`](https://github.com/rhinorescuejason-cpu/video-contact-sheet-mcp)** — Turn videos into low-token `3×3/4×4` keyframe contact sheets & `VIDEO.md` shot timelines
- **[`video-qc-mcp`](https://github.com/rhinorescuejason-cpu/video-qc-mcp)** — Local FFmpeg `-14 LUFS`, silence, black-frame & 9:16 safe-zone QC MCP (Glama A)
- **[`astra-video-guard`](https://github.com/rhinorescuejason-cpu/astra-video-guard)** — GPT-6.3 Astra 272K token & 512MB upload guard + A/V sync auditor MCP/CLI (Glama A)
- **[`ai-video-agent-skills`](https://github.com/rhinorescuejason-cpu/ai-video-agent-skills)** — 29 free MIT `SKILL.md` video & audio workflows
- **Free Online Safe-Zone Checker + PNG Export:** [shortscutai.com/calculators/shorts-safe-zone-checker](https://shortscutai.com/calculators/shorts-safe-zone-checker)

## Support

If `shorts-explainer-kit` saved you production time, please consider giving it a ⭐ on [GitHub](https://github.com/rhinorescuejason-cpu/shorts-explainer-kit) — it helps others discover the project!

## License

MIT — see [`LICENSE`](LICENSE).
