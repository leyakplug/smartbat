const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { SLIDES, BRAND } = require('./content');

const W = 1080, H = 1350;
const OUT = path.join(__dirname, 'out');

// ---------- design tokens: one grid, one palette ----------
const T = {
  ink:      '#0C0E10',
  surface:  '#151A1F',
  line:     '#242B33',
  paper:    '#F4F6F3',
  muted:    '#98A1AA',
  accent:   '#C8FF4D',
  accent2:  '#FF6A45',
  mx:       84,   // side margin
  mt:       80,   // top margin
  mb:       88,   // bottom margin
};

const fontFile = (f) =>
  'data:font/woff2;base64,' +
  fs.readFileSync(path.join(__dirname, 'fonts', f)).toString('base64');

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// *word* -> accent span
const mark = (s) => esc(s).replace(/\*([^*]+)\*/g, '<span class="hl">$1</span>');
// only drop the headline back when there is an emphasised part to pop against
const hasHl = (s) => (s.includes('*') ? 'has-hl' : '');

const css = `
@font-face{font-family:Inter;src:url(${fontFile('Inter-400.woff2')})format('woff2');font-weight:100 900;}
@font-face{font-family:Grotesk;src:url(${fontFile('SpaceGrotesk-700.woff2')})format('woff2');font-weight:100 900;}
@font-face{font-family:Mono;src:url(${fontFile('JetBrainsMono-400.woff2')})format('woff2');font-weight:100 900;}

*{margin:0;padding:0;box-sizing:border-box;}
html,body{width:${W}px;height:${H}px;overflow:hidden;}
body{
  font-family:Inter,sans-serif;
  background:${T.ink};
  color:${T.paper};
  -webkit-font-smoothing:antialiased;
}

.slide{
  position:relative;width:${W}px;height:${H}px;
  padding:${T.mt}px ${T.mx}px ${T.mb}px;
  display:flex;flex-direction:column;
  overflow:hidden;
}
/* faint grid texture = personality without noise */
.slide::before{
  content:'';position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(${T.paper} 1px,transparent 1px),
                   linear-gradient(90deg,${T.paper} 1px,transparent 1px);
  background-size:90px 90px;opacity:.028;
}
.slide.bright{background:${T.accent};color:${T.ink};}
.slide.bright::before{background-image:linear-gradient(${T.ink} 1px,transparent 1px),
                   linear-gradient(90deg,${T.ink} 1px,transparent 1px);opacity:.05;}

/* ---------- furniture ---------- */
.top{display:flex;align-items:center;justify-content:space-between;gap:24px;z-index:1;}
.tag{
  font-family:Mono;font-size:21px;font-weight:700;letter-spacing:.16em;
  text-transform:uppercase;display:flex;align-items:center;gap:12px;
  color:${T.muted};white-space:nowrap;
}
.bright .tag{color:rgba(12,14,16,.62);}
.dot{width:13px;height:13px;border-radius:50%;background:${T.accent2};flex:none;
     box-shadow:0 0 0 6px rgba(255,106,69,.16);}

.pips{display:flex;gap:7px;align-items:center;}
.pip{width:26px;height:5px;border-radius:3px;background:${T.line};}
.pip.on{background:${T.accent};}
.bright .pip{background:rgba(12,14,16,.2);}
.bright .pip.on{background:${T.ink};}

.spacer{flex:1 1 auto;min-height:28px;}

.bottom{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;z-index:1;}
.handle{font-family:Mono;font-size:22px;font-weight:700;letter-spacing:.06em;color:${T.muted};}
.bright .handle{color:rgba(12,14,16,.6);}
.count{font-family:Mono;font-size:22px;font-weight:700;letter-spacing:.06em;color:${T.muted};}
.bright .count{color:rgba(12,14,16,.6);}

/* ---------- type ---------- */
/* tight line-heights let glyph ink spill past the content box; the vertical
   padding contains it so the measured box is the true rendered extent. */
.numeral{
  font-family:Grotesk;font-weight:700;font-size:150px;line-height:.84;
  letter-spacing:-.05em;color:${T.accent};padding:8px 0 36px;
}
h1{
  font-family:Grotesk;font-weight:700;letter-spacing:-.032em;
  line-height:1.02;text-wrap:balance;padding:10px 0;
}
.hook h1{font-size:97px;}
.step h1{font-size:78px;}
.cta  h1{font-size:88px;}
.hl{color:${T.accent};}
/* on the lime ground the accent IS the background, so emphasis comes from
   weight of colour: the set-up drops back, the claim sits at full ink. */
.bright h1{color:${T.ink};}
.bright h1.has-hl{color:rgba(12,14,16,.48);}
.bright .hl{color:${T.ink};}

.rule{width:104px;height:8px;border-radius:4px;background:${T.accent2};flex:none;}
.bright .rule{background:${T.ink};}

p.body{
  font-size:35px;line-height:1.44;font-weight:400;color:${T.muted};
  max-width:830px;text-wrap:pretty;
}
.bright p.body{color:rgba(12,14,16,.78);font-weight:500;}

.code{
  border:1px solid ${T.line};background:${T.surface};border-radius:18px;
  padding:26px 30px;display:flex;align-items:center;gap:18px;max-width:100%;
}
.code .glyph{font-family:Mono;font-size:26px;font-weight:700;color:${T.accent2};flex:none;}
.code code{
  font-family:Mono;font-size:26px;font-weight:400;color:${T.paper};
  white-space:nowrap;letter-spacing:-.01em;flex:1 1 auto;min-width:0;
}

.cue{
  align-self:flex-start;font-family:Mono;font-size:25px;font-weight:700;
  letter-spacing:.1em;text-transform:uppercase;
  border:2px solid rgba(12,14,16,.3);border-radius:999px;padding:14px 28px;
}

.keyword{
  align-self:flex-start;font-family:Grotesk;font-weight:700;font-size:94px;
  letter-spacing:.02em;background:${T.ink};color:${T.accent};
  border-radius:22px;padding:26px 52px 34px;line-height:1;
}
.note{
  font-family:Mono;font-size:24px;font-weight:700;letter-spacing:.12em;
  text-transform:uppercase;color:rgba(12,14,16,.5);
}
`;

function slideHTML(s, i) {
  const n = i + 1;
  const bright = s.type === 'hook' || s.type === 'cta';
  const pips = SLIDES.map((_, k) =>
    `<span class="pip${k === i ? ' on' : ''}"></span>`).join('');

  const tag = s.type === 'step'
    ? `STEP ${String(s.step).padStart(2, '0')} / 08`
    : s.eyebrow;

  let mid = '';
  if (s.type === 'step') {
    mid = `
      <div data-el class="numeral">${String(s.step).padStart(2, '0')}</div>
      <div style="height:12px"></div>
      <h1 data-el>${mark(s.title)}</h1>
      <div style="height:34px"></div>
      <div data-el class="rule"></div>
      <div style="height:34px"></div>
      <p data-el class="body">${esc(s.body)}</p>
      ${s.code ? `<div style="height:40px"></div>
      <div class="code"><span class="glyph">$</span><code data-el data-fit>${esc(s.code)}</code></div>` : ''}`;
  } else if (s.type === 'hook') {
    mid = `
      <h1 data-el class="${hasHl(s.title)}">${mark(s.title)}</h1>
      <div style="height:40px"></div>
      <p data-el class="body">${esc(s.body)}</p>`;
  } else {
    mid = `
      <h1 data-el class="${hasHl(s.title)}">${mark(s.title)}</h1>
      <div style="height:34px"></div>
      <p data-el class="body">${esc(s.body)}</p>
      <div style="height:52px"></div>
      <div data-el class="keyword">${esc(s.keyword)}</div>
      <div style="height:26px"></div>
      <div data-el class="note">${esc(s.note)}</div>`;
  }

  const foot = s.type === 'hook'
    ? `<div data-el class="cue">${esc(s.cue)}</div><div style="height:34px"></div>`
    : '';

  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="slide ${s.type}${bright ? ' bright' : ''}">
  <div class="top">
    <div data-el class="tag">${bright ? '<span class="dot"></span>' : '<span class="dot"></span>'}${esc(tag)}</div>
    <div data-el class="pips">${pips}</div>
  </div>
  <div class="spacer"></div>
  ${mid}
  <div class="spacer"></div>
  ${foot}
  <div class="bottom">
    <div data-el class="handle">${esc(BRAND.handle)}</div>
    <div data-el class="count">${String(n).padStart(2, '0')} / 10</div>
  </div>
</div></body></html>`;
}

// ---------- auto-fit: shrink single-line code until it fits its panel ----------
const FIT = () => {
  for (const el of document.querySelectorAll('[data-fit]')) {
    let size = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > el.clientWidth && size > 15) {
      size -= 0.5;
      el.style.fontSize = size + 'px';
    }
  }
};

// ---------- automated layout check ----------
const CHECK = ({ W, H, mx, mt, mb }) => {
  const issues = [];
  const els = [...document.querySelectorAll('[data-el]')];
  const safe = { l: mx, r: W - mx, t: mt, b: H - mb };
  const EPS = 1.0;

  for (const el of els) {
    const r = el.getBoundingClientRect();
    const name = (el.className || el.tagName).toString().split(' ')[0];
    const txt = (el.textContent || '').trim().slice(0, 34);
    const id = `${name}("${txt}")`;

    if (r.left   < safe.l - EPS) issues.push(`${id} overflows LEFT by ${(safe.l - r.left).toFixed(1)}px`);
    if (r.right  > safe.r + EPS) issues.push(`${id} overflows RIGHT by ${(r.right - safe.r).toFixed(1)}px`);
    if (r.top    < safe.t - EPS) issues.push(`${id} overflows TOP by ${(safe.t - r.top).toFixed(1)}px`);
    if (r.bottom > safe.b + EPS) issues.push(`${id} overflows BOTTOM by ${(r.bottom - safe.b).toFixed(1)}px`);

    // text clipped inside its own box?
    if (el.scrollHeight > el.clientHeight + 2 && el.clientHeight > 0)
      issues.push(`${id} is vertically clipped (${el.scrollHeight} > ${el.clientHeight})`);
    if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0)
      issues.push(`${id} is horizontally clipped (${el.scrollWidth} > ${el.clientWidth})`);
  }

  // pairwise overlap between non-nested elements
  for (let i = 0; i < els.length; i++) {
    for (let j = i + 1; j < els.length; j++) {
      const a = els[i], b = els[j];
      if (a.contains(b) || b.contains(a)) continue;
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      const ox = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
      const oy = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
      if (ox > EPS && oy > EPS)
        issues.push(`OVERLAP ${ox.toFixed(1)}x${oy.toFixed(1)}px between ` +
          `"${(a.textContent || a.className).trim().slice(0, 22)}" and ` +
          `"${(b.textContent || b.className).trim().slice(0, 22)}"`);
    }
  }

  // page must not scroll at all
  if (document.body.scrollWidth > W)  issues.push(`page scrollWidth ${document.body.scrollWidth} > ${W}`);
  if (document.body.scrollHeight > H) issues.push(`page scrollHeight ${document.body.scrollHeight} > ${H}`);

  return issues;
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });

  let total = 0;
  for (let i = 0; i < SLIDES.length; i++) {
    const file = path.join(__dirname, `slide-${String(i + 1).padStart(2, '0')}.html`);
    fs.writeFileSync(file, slideHTML(SLIDES[i], i));
    await page.goto('file://' + file);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(FIT);

    const issues = await page.evaluate(CHECK, { W, H, mx: T.mx, mt: T.mt, mb: T.mb });
    const label = `slide-${String(i + 1).padStart(2, '0')}`;
    if (issues.length) {
      total += issues.length;
      console.log(`✗ ${label}`);
      issues.forEach((x) => console.log(`    ${x}`));
    } else {
      console.log(`✓ ${label}  clean`);
    }

    await page.screenshot({ path: path.join(OUT, `${label}.png`) });
  }

  await browser.close();
  console.log(total === 0
    ? '\nLAYOUT CHECK PASSED — 10/10 slides clean.'
    : `\nLAYOUT CHECK FAILED — ${total} issue(s).`);
  process.exit(total === 0 ? 0 : 1);
})();
