---
name: valor-design
description: Use this skill to generate well-branded interfaces and assets for Valor Church, either for production or throwaway prototypes / mocks / slide decks / social graphics. Contains essential design guidelines, the two visual modes (Dark Authority + Warm Clarity), colors, type, fonts, brand assets, slide templates, and a website UI kit for prototyping. Triggers on any request for a PDF, .docx, slide, social graphic, printed handout, web page, mock, or any other Valor Church visual artifact.
user-invocable: true
---

# Valor Church — Design Skill

Read `README.md` first. It is the source of truth for the brand: the two visual modes, the four pillars, the maroon rule, the voice + punctuation rules, the iconography stance.

Then explore the rest of the skill:

- `colors_and_type.css` — CSS custom properties for both modes. Drop into any HTML output.
- `assets/logo/` — six brand-approved logo lockups (mark / horizontal / vertical × dark-ink / light-ink). 3000×3000 transparent PNGs.
- `reference/` — original source materials (`Valor Church Visual Intro.pdf`, `Brand Colors.pdf`).
- `preview/` — small reference cards rendering every token, component, and pairing.
- `slides/` — sample 16:9 slide deck (`slides/index.html`) covering title, scripture, big quote, comparison, key point, closer.
- `ui_kits/website/` — high-fidelity React components for valor.church, with an assembled homepage at `ui_kits/website/index.html`.

## How to use

**If creating visual artifacts** (slides, web mocks, throwaway prototypes, social graphics, one-off HTML files):
1. Copy the relevant tokens from `colors_and_type.css` into the output.
2. Copy the needed logo PNG(s) from `assets/logo/` into the output's asset folder. Reference them by relative path.
3. Pick a mode before building. Mode 1 (Dark Authority) for hero / campaign / signage. Mode 2 (Warm Clarity) for guides / pastoral / forms.
4. Apply the signature moves: top khaki strip + left burgundy rail (both modes), ghost V-mark (Mode 1), double rule + callout box with left burgundy accent (Mode 2).
5. Save the result as a static HTML file and present it to the user.

**If working on production code:**
1. Read `colors_and_type.css` and `ui_kits/website/styles.css` to absorb the token system.
2. Read each component in `ui_kits/website/*.jsx` to understand the component vocabulary.
3. Read the Content Fundamentals + Iconography sections of `README.md` for copy and icon rules.
4. Apply tokens, components, and rules consistently. The README's "AI Slop Rules" list (inherited from the print skill) defines what to refuse.

## Non-negotiable rules

These override everything below. If a request contradicts one of these, decline and explain.

1. **Fonts.** Archivo (Black / Bold / Regular) and PT Serif (Bold / Regular / Italic) ONLY. Never Helvetica, never Inter, never system-ui, never a designer's "sensible default." Both families ship locally in `fonts/` — Archivo as a variable font covering every weight and width (plus static cuts), PT Serif as the four-style static set (regular, italic, bold, bold italic). `colors_and_type.css` loads them with `@font-face`; no Google Fonts dependency at runtime.
2. **Palette.** `#0d0d0d` (black), `#1a1a1a` (dark), `#4D3033` (burgundy), `#b5a97a` (khaki), `#f7f4f0` (off-white), `#ede8e0` (warm-mid), `#ffffff` (white). No invented colors. No gradients.
3. **The maroon rule.** Burgundy `#4D3033` as a background ALWAYS pairs with WHITE text. Black or dark text on burgundy is banned on every output, every surface. Before rendering any text, confirm the fill behind the characters; if it is burgundy, the text is white.
4. **No em dashes in public-facing copy.** Emails, social, print marketing, sermon handouts, slides, signage — all use periods or colons. Em dashes are only fine in internal working `.md` files.
5. **No emoji.** Anywhere in any Valor output.
6. **Two modes only.** Dark Authority (black, ghost mark, Archivo Black) for assertive surfaces. Warm Clarity (off-white, burgundy rail, PT Serif body) for inviting surfaces. Don't blend them.
7. **Four pillars, always in this order.** Unapologetic Preaching. Unashamed Worship. Unafraid Witness. Unceasing Prayer.
8. **Motto.** All for Him. All Excellent. All In.
9. **Tagline.** Stop Drifting. Build Resilient Faith.
10. **Verbatim contact.** URL `valor.church` (lowercase). Social `@myvalorchurchco`. Address `11500 W 84th Ave, Arvada, CO 80005`. Service `Sundays at 10a`.
11. **Logo asset naming.** The `-dark` / `-light` suffix describes ink color, not background. `*-dark.png` is dark ink for light backgrounds. `*-light.png` is light ink for dark backgrounds. The selection rule is inverted from the background color.
12. **No icons from outside Lucide.** When functional icons are needed (web nav, form indicators), use Lucide at 1.75px stroke, outline only. Never mix icon libraries.

## If the user invokes this skill without further guidance

Ask them what they want to build or design. Suggested clarifying questions:

- What is the artifact? (Slide, PDF, web page, social graphic, handout, form.)
- Which mode? Dark Authority or Warm Clarity? Or describe the audience and let me pick.
- Is this for a specific series, event, or campaign? What's the title and key copy?
- How long / how many slides / how many pages?
- Should it include the four pillars, an anchor verse, a numbered list, or a call-to-action?

Then act as an expert designer and output static HTML (for prototypes / slides / web) or follow the print skill's ReportLab + python-docx process (for PDF / Word, see the `valor-print-design-skill` repo for the full production process).

## Caveats inherited from the source

- The source codebase is print-first. The web UI kit in `ui_kits/website/` is an interpretive extension to web — the print system applied to web layouts. If/when an actual production website is built, audit the kit against it and reconcile.
- Photography conventions are described from the brand intro deck but no real photo library was provided; use placeholders until real assets are imported.
- The Lucide icon library is a designer's choice that matches the brand's geometric / structural feel. The source skill specifies no icon library. If the team adopts a different set, update the ICONOGRAPHY section of `README.md` and the Lucide references in this skill.
