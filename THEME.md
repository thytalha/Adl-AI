# AdlAI Web Theme — matched to the slides

Both decks were rendered (LibreOffice → PDF → PNG) and sampled on 2026-12-03. **Option 1 Academic** (the recommended presentation deck) is the theme source; the delivered deck differs and the difference is noted below.

## Option 1 Academic (followed)
- Deep green primary `#1E4D3A` (title panel, final workflow step, headers) → web token `forest-800`.
- White content cards on pale mint `#EEF3EF` background → `forest-50` page background, white `.card`.
- Gold kicker labels (~`#C19A3A`, letter-spaced uppercase, e.g. "FORMAL REPORT PRESENTATION") → `.kicker` gold `#B98A2F` for contrast on white.
- Serif display headings (Georgia-like) → Georgia/serif stack for headings; clean sans body.
- Square-ish cards, gold arrows between workflow steps, final step filled dark green → mirrored in the hero journey cards (step 4 Act filled green) and About Figure 1.
- Footer: "Formal Report Writing · FAST NUCES" + slide number → web footer prepared-for line.

## Delivered deck (differs — not followed)
Brightened navy `#0E2447`/white with cyan-teal-pink accents, rounded futuristic cards, sans display type. The web app follows Option 1 instead, per the review recommendation, so the live demo visually matches the deck Talha presents (slides 8–10).

## Token mapping (tailwind.config.js)
- `forest-800 #1E4D3A`, `forest-700 #275E47`, `forest-100 #E3EDE6`, `forest-50 #EEF3EF`, `gold #B98A2F`.
- Type: Georgia serif headings (`.serif`), system sans body, Nastaliq-friendly Urdu stack with RTL.
- Layout: green header band with gold active nav pill, gold disclaimer strip, hero split (green title panel + white "AdlAI in action" phone-journey panel), persona cards, large text toggle for projector readability.
