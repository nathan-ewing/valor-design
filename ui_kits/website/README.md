# Valor Church — Website UI Kit

A high-fidelity recreation of how the Valor brand applies on the web (valor.church). This kit is **interpretive**: the brand source materials are print-first (PDFs, Word docs) and no production codebase was provided. These components apply the print system's two visual modes, color tokens, typography stack, and signature structural moves to web layouts.

## What's here

- `index.html` — assembled homepage. Loads React + Babel inline.
- `SiteHeader.jsx` — top utility bar + dark navigation with wordmark, primary nav, and "Plan a Visit" CTA.
- `Hero.jsx` — Mode 1 hero with ghost V-mark, Archivo Black display, framing italic.
- `FourPillars.jsx` — the four pillars in fixed order, numbered, Mode 2 surface.
- `SermonSeriesCard.jsx` — current series block with cover, label rail, listen CTA.
- `EventList.jsx` — upcoming events, card list with burgundy number badges.
- `VisitBlock.jsx` — Mode 1 "Plan a Visit" closer with address, service time, motto.
- `SiteFooter.jsx` — dark footer with wordmark, lockup, links, social.

## What's intentionally omitted

- Sermon detail / video player (would require real media + the church's actual sermon library).
- Give / online tithing flow (requires the church's processor of choice).
- Search and full event detail pages.
- Mobile breakpoints below 720px — designed at 1280px width per the kit convention.

If the team builds a production site, these omissions should be filled in against the same tokens and component vocabulary.

## Component vocabulary applied to web

| Print move | Web equivalent |
|---|---|
| Top khaki accent strip | Top utility bar OR thin khaki line under nav |
| Left burgundy rail | Left content rail on inner pages |
| Ghost V-mark | Hero background, low-opacity cropped off right edge |
| Double rule | Section opener / closer at page scope |
| Burgundy number badge | Numbered list items (pillars, events, steps) |
| Callout box with left accent | Verse-of-week, pastoral quote |
| Tracked Archivo Bold label | Section eyebrows, kicker lines |
