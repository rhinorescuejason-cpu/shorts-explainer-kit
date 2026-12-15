import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const EXPECTED_SCENES = [
  '01-price-cliff-chart.html',
  '02-terminal-typewriter.html',
  '03-verdict-split-card.html',
  '04-pipeline-steps-reveal.html',
  '05-bar-race-benchmark.html',
  '06-dual-speaker-quote.html',
];

test('all 6 9:16 scenes exist, enforce 1080x1920 safe zone, and have zero external CDN scripts', () => {
  const scenesDir = path.join(ROOT, 'scenes');
  for (const file of EXPECTED_SCENES) {
    const full = path.join(scenesDir, file);
    assert.ok(fs.existsSync(full), `Missing scene: ${file}`);
    const html = fs.readFileSync(full, 'utf8');
    assert.match(
      html,
      /(width:\s*1080px;\s*height:\s*1920px;|--w:\s*1080px;\s*--h:\s*1920px;)/,
      `${file} must lock 1080x1920 canvas`
    );
    assert.match(
      html,
      /top:\s*269px;\s*bottom:\s*460px;\s*left:\s*48px;\s*right:\s*184px;/,
      `${file} must lock 9:16 cross-platform safe zone`
    );
    assert.doesNotMatch(html, /<script[^>]+src=["']https?:/i, `${file} must not load remote scripts`);
    assert.doesNotMatch(html, /<link[^>]+href=["']https?:/i, `${file} must not load remote stylesheets`);
  }
});

test('interactive gallery index.html links all 6 scenes and SKILL.md has valid frontmatter', () => {
  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  for (const file of EXPECTED_SCENES) {
    assert.ok(indexHtml.includes(`scenes/${file}`), `index.html missing link to scenes/${file}`);
  }
  const skillMd = fs.readFileSync(path.join(ROOT, 'skills/shorts-explainer-kit/SKILL.md'), 'utf8');
  assert.match(skillMd, /^---\nname: shorts-explainer-kit\n/);
  assert.match(skillMd, /license: MIT/);
  assert.ok(fs.existsSync(path.join(ROOT, 'assets/demo-preview.svg')), 'Missing assets/demo-preview.svg');
});
