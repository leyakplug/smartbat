# Carousel — "Record your whole day"

10-slide Instagram carousel, 1080×1350 (4:5). Exported PNGs are in `slides/`.

Topic sourced from a reel by @seankochel on [Screenpipe](https://github.com/mediar-ai/screenpipe)
(YC S26) — recording your workday locally and having an LLM turn the repeated
work into an automation. The reel itself is a short concept pitch; the eight
teaching steps here are that concept built out into an actual method, grounded
in Screenpipe's documented setup (MCP server, pipes, retention/permissions).

## Structure

| Slide | Role |
|-------|------|
| 01 | Hook — the claim the carousel pays off |
| 02–09 | One step each, in order |
| 10 | CTA — comment `RECALL` for the full guide |

## Regenerating

```bash
npm install playwright
node render.js
```

Writes `out/slide-01..10.png` and runs the layout check. The build **fails**
(non-zero exit) if any element overlaps another, escapes the safe area, or gets
clipped — so a copy change can't silently break a slide.

## Editing

- **Copy** lives in `content.js`. Wrap a phrase in `*asterisks*` to accent it.
- **Handle** — set `BRAND.handle` in `content.js`; it currently reads
  `@yourhandle` and appears on all 10 slides.
- **Keyword** — `BRAND.keyword` drives both the CTA body and the chip.
- **Design tokens** (palette, margins) are the `T` object at the top of
  `render.js`. One grid, one palette: the 84px side margin and the ink/lime/coral
  triad are shared by every slide.

Long shell commands auto-shrink to fit their panel rather than truncating.
