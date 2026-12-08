/**
 * LEGACY PRE-UPGRADE V1 THUMBNAIL SCRIPT (historical Video #001 draft).
 * Superseded by QuickFlow Engine 2.0 Cinematic 3D Motion Graphics Thumbnail Standard
 * (see AGENTS.md, .agents/skills/quickflow-art-direction/SKILL.md, and
 * public/brand/canonical-thumbnail-v1.jpg). Do NOT copy legacy category badges
 * ("UNDER THE HOOD") or diagram-style layouts for future episodes.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_PATH = path.join(ROOT, 'out', 'Video1-Thumbnail.png');
const FONT_B64 = fs.readFileSync(path.join(ROOT, 'public', 'fonts', 'Tektur-Black.woff2')).toString('base64');

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: 'QuickFlowDisplay';
    src: url(data:font/woff2;base64,${FONT_B64}) format('woff2');
    font-weight: 900;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 3840px;
    height: 2160px;
    background: #1D2636;
    font-family: 'Segoe UI', sans-serif;
    overflow: hidden;
    position: relative;
    color: #C4F5FF;
  }
  .bg-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(123,147,184,0.08) 2px, transparent 2px),
      linear-gradient(to bottom, rgba(123,147,184,0.08) 2px, transparent 2px);
    background-size: 160px 160px;
  }
  .badge {
    position: absolute;
    left: 180px;
    top: 140px;
    width: 900px;
    height: 112px;
    border-radius: 9999px;
    background: #22D3EE;
    color: #182238;
    font-family: 'QuickFlowDisplay', sans-serif;
    font-size: 52px;
    font-weight: 900;
    letter-spacing: 0.14em;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 60px rgba(34,211,238,0.45);
  }
  .headline {
    position: absolute;
    left: 180px;
    top: 300px;
    width: 3480px;
    font-family: 'QuickFlowDisplay', sans-serif;
    font-size: 210px;
    font-weight: 900;
    line-height: 1.02;
    letter-spacing: 0.02em;
    background: linear-gradient(90deg, #D946EF 0%, #7563FF 50%, #22D3EE 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .subheadline {
    position: absolute;
    left: 180px;
    top: 528px;
    font-family: 'QuickFlowDisplay', sans-serif;
    font-size: 120px;
    font-weight: 900;
    letter-spacing: 0.03em;
    color: #C4F5FF;
  }
  .stage {
    position: absolute;
    left: 180px;
    top: 760px;
    width: 3480px;
    height: 1020px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .col {
    display: flex;
    flex-direction: column;
    gap: 80px;
    width: 960px;
  }
  .card {
    background: #182238;
    border-radius: 44px;
    padding: 56px 68px;
    box-shadow: 0 24px 64px rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .card-alice { border: 8px solid #22D3EE; }
  .card-bob { border: 8px solid #7563FF; }
  .card-title { font-family: 'QuickFlowDisplay', sans-serif; font-size: 82px; font-weight: 900; color: #F8FAFC; }
  .card-sub { font-size: 50px; font-weight: 700; color: #9AB1D4; margin-top: 10px; }
  .gate {
    width: 1080px;
    height: 760px;
    background: #212D4A;
    border: 10px solid #22D3EE;
    border-radius: 56px;
    box-shadow: 0 32px 96px rgba(34,211,238,0.22);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 36px;
    padding: 60px;
  }
  .gate-title { font-family: 'QuickFlowDisplay', sans-serif; font-size: 100px; font-weight: 900; color: #F8FAFC; letter-spacing: 0.03em; }
  .gate-sub { font-family: 'QuickFlowDisplay', sans-serif; font-size: 52px; font-weight: 900; color: #22D3EE; }
  .outcomes {
    display: flex;
    flex-direction: column;
    gap: 80px;
    width: 940px;
  }
  .pill {
    border-radius: 44px;
    padding: 68px 60px;
    font-family: 'QuickFlowDisplay', sans-serif;
    font-size: 78px;
    font-weight: 900;
    text-align: center;
    box-shadow: 0 24px 64px rgba(0,0,0,0.45);
  }
  .pill-win {
    background: rgba(16,185,129,0.18);
    border: 8px solid #10B981;
    color: #34D399;
  }
  .pill-lose {
    background: rgba(239,68,68,0.18);
    border: 8px solid #EF4444;
    color: #F87171;
  }
</style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="badge">UNDER THE HOOD</div>
  <div class="headline">NO DOUBLE BOOKINGS</div>
  <div class="subheadline">HOW ROOM 402 STAYS SAFE</div>

  <div class="stage">
    <div class="col">
      <div class="card card-alice">
        <div>
          <div class="card-title">ALICE</div>
          <div class="card-sub">Book Room 402</div>
        </div>
        <svg width="110" height="110" viewBox="0 0 48 48" fill="none">
          <path d="M8 24H40M28 12L40 24L28 36" stroke="#22D3EE" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="card card-bob">
        <div>
          <div class="card-title">BOB</div>
          <div class="card-sub">Book Room 402</div>
        </div>
        <svg width="110" height="110" viewBox="0 0 48 48" fill="none">
          <path d="M8 24H40M28 12L40 24L28 36" stroke="#7563FF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>

    <div class="gate">
      <svg width="210" height="210" viewBox="0 0 120 128" fill="none">
        <path d="M38 56V36C38 21 48 12 60 12C72 12 82 21 82 36V56" stroke="#CBD5E1" stroke-width="11" stroke-linecap="round"/>
        <rect x="24" y="52" width="72" height="58" rx="12" fill="#D97706" stroke="#FDE68A" stroke-width="3"/>
        <circle cx="60" cy="76" r="7" fill="#0F172A"/>
        <path d="M57 78L55 94H65L63 78Z" fill="#0F172A"/>
      </svg>
      <div class="gate-title">ROOM 402</div>
      <div class="gate-sub">ONE SOURCE OF TRUTH</div>
    </div>

    <div class="outcomes">
      <div class="pill pill-win">✓ BOOKED</div>
      <div class="pill pill-lose">✕ REJECTED</div>
    </div>
  </div>
</body>
</html>`;

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 3840, height: 2160 } });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: OUT_PATH, type: 'png' });
await browser.close();
console.log('Saved:', OUT_PATH);
