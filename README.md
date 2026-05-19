# Valor Church — Design System

A brand operating system for **Valor Church**, an SBC and Send Network church plant in NW Arvada, Colorado. This design system governs every PDF, Word doc, slide, social graphic, and printed handout the church produces.

> **Mission.** Exalt God by boldly making disciples of valor, uniting as a faith family, and serving our city.
>
> **Motto.** All for Him. All Excellent. All In.
>
> **Tagline.** Stop Drifting. Build Resilient Faith.

## The Two Visual Modes

Every Valor artifact belongs to one of two modes. Choose before you design.

**MODE 1 — DARK AUTHORITY.** Full-bleed black (`#0d0d0d`) with a ghost V-mark cropping off the right edge, Archivo Black headlines in white, PT Serif Italic sub-lines in khaki, a top khaki accent strip, and a left burgundy rail. Emotional register: *"We know who we are."* Used for campaign covers, directional signage, lanyards, event cards, outreach pieces, sermon-series openers.

**MODE 2 — WARM CLARITY.** Off-white (`#f7f4f0`) page with a dark header bar over a khaki rule, a left burgundy rail in the content zone, Archivo Bold labels, PT Serif Bold questions, PT Serif Regular body, warm-mid callout boxes with a left burgundy accent. Emotional register: *"Come in. There's room here."* Used for small group guides, pastoral letters, sermon notes, discipleship resources, forms.

The two modes are intentionally in tension. Don't smooth it out.

## Sources

These shipped with the project. Stored under `reference/` and `assets/` for offline use, even if the original is gone.

| Source | Where it lives | What's in it |
|---|---|---|
| `justinmckay-bot/valor-print-design-skill` (GitHub) | `SKILL.md`, `assets/logo/*` | Authoritative print spec, six logo lockups (mark / horizontal / vertical × dark / light), helper functions for ReportLab. |
| `Valor Church Visual Intro.pdf` | `reference/Valor Church Visual Intro.pdf` | Brand introduction deck — mission, four core values, logo family, fonts, mockups. |
| `Brand Colors.pdf` | `reference/Brand Colors.pdf` | The four official brand hexes: `#000000`, `#4D3033`, `#9F936B`, `#3B4A50`. |
| Logo lockups (6 PNGs) | `assets/logo/*.png` | 3000×3000 transparent PNGs — mark / horizontal / vertical, each in a dark-ink and light-ink variant. |

> **Asset naming — read carefully.** The `-dark` / `-light` suffix describes the **ink color of the asset**, not the background it sits on. `*-dark.png` is dark ink for light backgrounds. `*-light.png` is light ink for dark backgrounds. The selection rule in code is inverted from the background color.

## Index of this folder

- `README.md` *(this file)* — context, content fundamentals, visual foundations, iconography.
- `SKILL.md` — Claude Code / Claude Skills entry point. Mirrors `valor-print-design-skill` but adapted for HTML/PDF/slide output.
- `colors_and_type.css` — CSS custom properties and semantic classes for both modes.
- `assets/` — logos and brand imagery.
- `reference/` — original source PDFs.
- `preview/` — small HTML cards that render the Design System tab.
- `ui_kits/website/` — high-fidelity HTML/JSX kit recreating valor.church web surfaces.
- `slides/` — sample 16:9 slide templates (title, scripture, big quote, comparison, sermon notes, closer).
- `fonts/` — full Archivo family (regular + condensed / semi-condensed / semi-expanded / expanded widths, all weights, plus the variable font) and PT Serif (regular, italic, bold, bold italic). `colors_and_type.css` loads `Archivo-VariableFont_wdth_wght.ttf` + its italic and the four PT Serif statics via `@font-face`. SIL OFL license at `fonts/PTSerif-OFL.txt`. No Google Fonts dependency at runtime.

---

# Content Fundamentals

Every word Valor publishes carries the same posture: **bold but human**. Not corporate, not casual-cool, not "winking at the camera." The voice is a pastor who's done the reading, talks plainly, and means what he says.

## Tone

- **Direct.** Short sentences. Verbs first. "Stop drifting." "Build resilient faith." "Come in. There's room here."
- **Theological without jargon.** "Disciples of valor," not "spiritual formation outcomes." When a theological term is used, it's defined inline or carried by the surrounding sentence.
- **Warm authority.** Mode 1 says *we know who we are*. Mode 2 says *come in, there's room here*. The voice should shift register with the mode but never lose either side.
- **Hospitable, not chummy.** "You're welcome here" — never "Hey friend!"

## Person + Voice

- **"We"** for the church as a body — *we exalt, we build, we serve our city.*
- **"You"** when addressing the reader directly — *you have a place at the table.*
- **"I"** only in pastoral letters or signed messages, signed simply: *Justin*.
- Never first-person plural "we" meaning the staff. The "we" is the family.

## Casing

- **ALL CAPS — Archivo Bold/Black only.** Section labels (`UNDERSTANDING THE TEXT`), document type labels (`SMALL GROUP GUIDE`), wordmarks, top-of-page directional labels. Tracked +1.5 letter-spacing.
- **Title Case** for series titles, document titles, sermon series, event names.
- **Sentence case** for body copy, questions, callouts, captions.
- Never use Title Case inside body copy or buttons. Never use ALL CAPS in PT Serif.

## Punctuation rules

- **No em dashes in public-facing copy.** Public copy means: emails, social, print marketing, sermon handouts, slides, signage. Use a period or a colon instead. Em dashes are fine in internal working `.md` files only (including this one — these are working notes, not public copy).
- **Single sentences end with a period.** Slogans, taglines, mottos — period at the end. *"Stop Drifting. Build Resilient Faith."* never *"Stop Drifting. Build Resilient Faith"*
- **Numerals for time.** `Sundays at 10a` — lowercase `a`, no space, no period.
- **Lowercase URL.** `valor.church` — never `Valor.church`, never `https://valor.church` in display copy.
- **Social handle.** `@myvalorchurchco` — verbatim, lowercase.

## Emoji

**Never.** Emoji are not used in any Valor output — print, social, web, slides, email. The visual identity is carried by typography and the V-mark; emoji undermine the seriousness of the brand. If a list needs visual rhythm, use Archivo Bold labels or the burgundy number badge.

## Unicode special characters

- En dash (`–`) for ranges only: `Sundays at 10:00–11:00a`.
- Curly quotes are fine in body copy but never required.
- No bullets in headline copy. Bullets are fine in body lists, rendered as `•` or as flush hyphens.

## Specific recurring copy — verbatim

| What | Exact wording |
|---|---|
| Mission | Exalt God by boldly making disciples of valor, uniting as a faith family, and serving our city. |
| Tagline (sub-tagline under wordmark) | Stop Drifting. Build Resilient Faith. |
| Motto (used as a closer / hashtag-ish stamp) | All for Him. All Excellent. All In. |
| Four pillars (always in this order) | Unapologetic Preaching. Unashamed Worship. Unafraid Witness. Unceasing Prayer. |
| URL | valor.church |
| Social | @myvalorchurchco |
| Address | 11500 W 84th Ave, Arvada, CO 80005 |
| Service time | Sundays at 10a |

## Examples — Vibe Check

**Good.**

> Come in. There's room here. We're a faith family in NW Arvada that believes resilient faith is built — not absorbed. Sundays at 10a, 11500 W 84th Ave.

> Stop drifting. The four pillars are unapologetic preaching, unashamed worship, unafraid witness, unceasing prayer. We're not adding to that list.

**Bad.**

> Hey friend! 👋 We'd LOVE to see you at Valor — come check us out! ✨ Coffee's on us! 🙏
> *(Wrong: emoji, exclamation salad, casual-cool tone, "check us out.")*

> We aim to deliver high-impact discipleship outcomes for the Arvada community through scalable small-group infrastructure.
> *(Wrong: corporate jargon, "outcomes," "scalable.")*

---

# Visual Foundations

The brand is built on a tight set of moves. The same components, in the same configurations, every time. The signature is in the consistency, not in invention.

## Color

Four official brand colors live on the brand sheet: **black `#000000`, burgundy `#4D3033`, khaki `#9F936B`, slate `#3B4A50`**. The working extended palette adds softer renderings for screens and the warm Mode 2 surfaces. See `colors_and_type.css` for the full token table.

The **maroon rule** is global, non-negotiable, and the rule that keeps breaking: **whenever burgundy `#4D3033` is the background — a rail, strip, badge, callout border, header band, sidebar, anything — the text on top of it must be WHITE.** Never dark. Never near-black. Never khaki for primary copy (khaki on burgundy is fine for ≤8pt secondary labels). Before rendering any text, ask: *what color is the fill directly behind these characters?*

Color is never distributed evenly. Khaki is an accent, never a primary fill. Burgundy is reserved for rails, badges, and small accents — never a large background. Two-thirds of the surface is always black (Mode 1) or off-white (Mode 2); the other colors are a tax on the page.

## Type

Two families, ever. **Archivo** for display and labels (Black for headlines, Bold for labels, Regular only for sub-body). **PT Serif** for body copy and emphasis (Regular for paragraphs, Bold for questions, Italic for framing lines). Never Helvetica. Never Times. Never system-ui. Never Inter, Roboto, or any "sensible default." Type carries the brand more than color does.

Hierarchy is preserved aggressively. Display (28–36pt), question (13pt), body (11pt), label (7.5–8pt) are four distinct sizes and weights — never flatten them. Body copy never goes below 11pt in print or 15px on screen.

## Backgrounds

- **Full-bleed black** in Mode 1, with the ghost V-mark cropped off the right or top-right edge at ~8–12% opacity. The mark is structural, not decoration — it occupies the right half of the canvas and gives the document depth.
- **Solid off-white** (`#f7f4f0`) in Mode 2. Never patterned. Never gradient. Warm-mid (`#ede8e0`) is reserved for callout boxes only.
- **No images as backgrounds.** When photography is used, it's contained inside a card or frame — never bled behind type.
- **No gradients.** Anywhere. If a gradient appears in a Valor artifact, it's wrong.

## Imagery

When photography is used (sermon series art, event headers), it skews **warm, slightly desaturated, with a softly grainy texture**. No cold blues. No high-saturation pastels. No cinematic teal/orange grades. Black-and-white is acceptable for portraits in pastoral contexts. Photos are framed by structural elements (rails, strips, headers) — they don't bleed.

## Animation

The brand is print-first; animation is rare. When something does animate (web header, slide transition):

- **Easing.** Standard ease-out (`cubic-bezier(0.2, 0.8, 0.2, 1)`) or linear for rails/strips that draw in. Never bouncy. Never overshoot.
- **Duration.** Short — 180–280ms for hover/press, 400–600ms for entrance.
- **Transitions.** Fades and slight upward translates (8–16px). No sliding-in-from-left carousels, no parallax, no Lottie illustrations.

## Hover + Press states

- **Hover.** Khaki underline on text links, never a color change. Buttons: 92% opacity, no scale.
- **Press.** Burgundy darkens to `#3a2326`, white stays white. Buttons: brief 98% scale.
- **Focus.** 2px khaki outline at 2px offset. Never a default browser blue.

## Borders + radii

- **Crisp rectangles.** Badges go to a max of 2pt radius (`--radius-badge`). Cards go to 4pt max. Anything more rounds away the authority.
- **Hairline borders.** When borders are needed, they're `0.6px` warm rule color, not gray, not black.
- **Double rule.** The signature structural move — a `0.9pt` khaki line over a `0.3pt` dark line, with a 4px gap. Used as section opener (after series titles in Mode 2) and section closer (above tagline footers). Never use a single rule where a double rule belongs.

## Shadows

- **None on Mode 1.** Black-on-black shadows don't carry; structural depth comes from the ghost V-mark and the rail.
- **Very subtle on Mode 2.** Callout boxes have no shadow — they're flat warm-mid with a left burgundy accent. If a card needs lift, use `0 1px 0 var(--rule-warm)` (a thin warm hairline under the card), never a soft drop shadow.

## Transparency + blur

- The ghost V-mark is the only transparency in the system (~8–12% alpha).
- No backdrop blur. No frosted glass. No glassmorphism. The brand pre-dates that vocabulary and doesn't adopt it.

## Corner radii (recap)

- **Buttons + badges:** 2px.
- **Cards + callouts:** 4px max, often 0 (sharp).
- **Images:** 0. Photos are framed rectangles. Never softened corners.
- **Inputs:** 2px. Underline-style write lines preferred over boxed inputs in Mode 2.

## Layout rules

- **Left-aligned, always.** Type is left-aligned to the rail or the content margin. Centered headlines are reserved for vertical lockups and signage. Never center body copy.
- **Generous margins.** US Letter at `0.65"` margin, content width `7.2"`. Web at `min(120px, 8vw)` outer padding.
- **Vertical rhythm.** Spacing is `xs/sm/md/lg/xl` (8 / 14 / 23 / 35 / 50px). Always step in tokens, never half-values.
- **Right edge clip is the most common production error.** Always wrap to content width minus right margin.
- **Fixed elements.** Top khaki strip (Mode 1) and left burgundy rail (both modes) are page-fixed structures — never floated, never optional.
- **No "hero sections with three feature cards in a grid."** That's marketing-website template grammar. Valor doesn't use it. Sections stack vertically, separated by double rules or section labels — not by colored backgrounds.

## Cards (when used)

- Rectangular, `4px` max radius.
- Warm-mid (`#ede8e0`) fill OR off-white with a `0.6px` rule-warm hairline border.
- Left burgundy accent bar when the card carries a question, callout, or named idea.
- No drop shadow. No rounded-corner-with-colored-left-border-only pattern (that's web-template trope).

## Cards vs. callouts

A **card** holds a named idea (sermon recap, profile, event). A **callout** is a quote, anchor verse, or pastoral aside. Callouts always have the left burgundy accent. Cards may or may not, depending on whether they carry a named idea.

## Iconography (summary — see ICONOGRAPHY section below)

The brand's primary "icon" is the **V-mark itself** — used at scale as a ghost background, mid-scale as a logo, and small as a numbered badge. The system doesn't use a general icon font. When functional icons are necessary (web navigation, form indicators), use **Lucide** at `1.75px` stroke weight in `--dark` or `--burgundy`. See ICONOGRAPHY for the full rules.

---

# Iconography

Valor doesn't lean on icons. The wordmark and the V-mark do the work that elsewhere would be done by an icon system.

## Brand marks

The V-mark is built from two stacked, hollowed-out chevrons forming a stylized `V`. It's the primary brand icon at any size. It appears in three roles:

1. **Ghost background (Mode 1).** Scaled to ~95% of canvas height, cropped off the right or top-right edge, at 8–12% alpha. Drawn from `assets/logo/mark-light.png` (the light-ink mark, designed for dark backgrounds).
2. **Logo placement (full opacity).** On capital campaign covers, sermon series title slides, lanyard fronts. Use the dark-ink `mark-dark.png` on light backgrounds; light-ink `mark-light.png` on dark.
3. **As part of the lockup.** Horizontal lockup for inline use (headers, footers, business cards); vertical lockup for stacked / centered use (covers, social squares).

All six PNG lockups live in `assets/logo/`. They're 3000×3000 with transparent backgrounds — they composite onto any fill.

## Numbered badges

The burgundy number badge is a *typographic* icon, not a glyph. Used in small group guides to number questions (01, 02, 03), in connect cards to number form steps, and in campaign documents to number commitments. Always burgundy fill, white Archivo Bold numerals at 7.5pt, 2pt corner radius, never rounded.

## Functional icons (web + slides)

For navigation, form indicators, and other functional needs the brand marks can't carry:

- **Library.** Use [Lucide](https://lucide.dev) at CDN. It's a clean, flat, single-stroke set that matches the geometric / structural feel of the V-mark.
- **Stroke weight.** `1.75px`. Never the default `2px` — it's slightly too heavy next to Archivo Bold.
- **Size.** Always step in 4: `16px / 20px / 24px / 32px`. Match adjacent text size, never larger.
- **Color.** `--dark` on light backgrounds, `--khaki` on dark backgrounds, `--burgundy` for accent (small label rows only).
- **No filled icons.** Never use solid/filled icon variants — Lucide's default outline style is the right answer.
- **No competing icon systems.** Don't mix Lucide with Heroicons, Material Symbols, Phosphor, Feather, or hand-drawn SVGs. One library, used sparingly.

> **Flagged substitution.** Valor's source materials don't specify a functional icon library — only the brand marks. Lucide is a designer's choice that matches the brand's geometric, flat, structural feel. If the team has a preferred set, swap globally by changing the CDN reference in `ui_kits/website/index.html` and any slide files.

## Emoji + unicode glyphs

**Never used.** The brand voice is hospitable but serious; emoji break the register. Unicode glyphs (• ◦ † ★) are also avoided — bullets in lists are rendered as `•` only when no Archivo Bold label hierarchy is available.

## Photography (related)

When photography appears next to the brand marks, it's framed inside a rectangle with no rounded corners. The mark and a photo are never overlaid on each other — the mark always sits in negative space.

---

*This README is internal working documentation. Em dashes are fine here. They are not fine in public-facing Valor copy.*
