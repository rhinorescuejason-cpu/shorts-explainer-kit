---
name: shorts-explainer-kit
description: Generate zero-dependency 1080x1920 (9:16) HTML/CSS/JS animated explainer video scenes locked to strict YouTube Shorts, TikTok, and Instagram Reels safe zones (top 269px, bottom 460px, left 48px, right 184px) for Playwright, HyperFrames, or FFmpeg recording.
license: MIT
upstream_projects:
  - https://github.com/rhinorescuejason-cpu/shorts-explainer-kit (MIT 9:16 HTML explainer scene kit)
  - https://github.com/rhinorescuejason-cpu/video-qc-mcp (MIT 9:16 safe-zone & -14 LUFS video QC MCP)
source: https://shortscutai.com/open-source
---

# Shorts Explainer Kit Skill (9:16 Safe-Zone HTML Scenes)

Use this skill when a user asks an AI coding agent (**Claude Code**, **Codex**, **Cursor**, **Antigravity**) to turn metrics, terminal workflows, comparisons, or podcast quotes into crisp **1080×1920 (9:16)** vertical explainer scenes without installing React, Remotion, or heavy web bundlers.

## Non-Negotiable Layout Rules

1. **Exact Viewport:** Every scene MUST declare `width: 1080px; height: 1920px; overflow: hidden;` on `body`.
2. **Strict Cross-Platform Safe Zone:** Every text block, chart, card, and caption MUST stay inside `.safe`:
   ```css
   .safe {
     position: absolute;
     top: 269px;
     bottom: 460px;
     left: 48px;
     right: 184px;
   }
   ```
   This single intersection clears the YouTube Shorts header/caption bar, TikTok right-rail icon stack, and Instagram Reels bottom UI simultaneously.
3. **Zero External Runtime Dependencies:** Do not link remote CDNs, Google Fonts, or external JS libraries that can stall headless capture. Use system UI / monospace font stacks and pure CSS/JS/SVG/Canvas animations.
4. **Non-Destructive Capture:** When recording frames or encoding MP4 with FFmpeg, always pass `-n` (no-clobber) and write renders into `./renders/`.

## Included Scene Templates

| Scene File | Visual Pattern | Best For |
| --- | --- | --- |
| `scenes/01-price-cliff-chart.html` | Animated SVG price/metric step chart | Token cliff warnings, SaaS vs API breakdowns |
| `scenes/02-terminal-typewriter.html` | macOS terminal typewriter sequence | CLI / MCP / FFmpeg tool demos |
| `scenes/03-verdict-split-card.html` | Side-by-side Option A vs Option B verdict | Tool comparisons, before/after trade-offs |
| `scenes/04-pipeline-steps-reveal.html` | Staggered 4-step workflow cards | Tutorials, QC checklists, step-by-step hooks |
| `scenes/05-bar-race-benchmark.html` | Animated horizontal bar race | Speed, cost, or token savings benchmarks |
| `scenes/06-dual-speaker-quote.html` | Two-speaker podcast Q&A cards + waveform | Audio-only podcast clips & commentary Shorts |

## Quick Workflow (Edit → Preview → Record → QC)

1. Duplicate the closest template from `scenes/` into `./renders/scene.html` and replace the headline, data labels, and animation delays (`250ms`–`1500ms` so the first frame hooks immediately).
2. Open `index.html` in any browser and click **Toggle Safe-Zone Guide** to verify nothing clips outside the red dashed `848×1191` safe box.
3. Capture at `1080×1920` via Playwright (`recordVideo: { size: { width: 1080, height: 1920 } }`), HyperFrames, or headless Chromium, then encode to `yuv420p` MP4 with FFmpeg (`-n -pix_fmt yuv420p -movflags +faststart`).
4. Run `video-qc-mcp` (`inspect_video` + `check_shorts_safezone`) before uploading.
