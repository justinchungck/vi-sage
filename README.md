# VI-SAGE（呈工作室）

Bilingual (`EN` / `繁體中文`) 5-page static website for **VI-SAGE（呈工作室）** — visual identity, bilingual websites, event organizing, and original music for Hong Kong's schools, ensembles, and arts organizations.

**Live Preview:** https://justinchungck.github.io/vi-sage/

Pure HTML, CSS, and Vanilla JavaScript — zero build step, zero frameworks, zero trackers.

## Pages

- **`index.html`** — Deeper Sage-Charcoal Monograph front page (`#262E2A` dominant · `#F7FFF9` secondary · `#92B09A` CTA with WCAG AA+ dark ink; `#F7FFF9` Light mode companion with `#92B09A` filled & outline buttons), **Lens + Botanical Sage** draft emblem, calm same-tone gradient mist opening (`呈` seal, optional `♪ Sound` cue), readability scrim, **6 brand-meaningful morphing 3D sculptures**, playable `D Maj9` chime, and compact 3-column footer.
- **`work.html`** — Clean exhibition plaques (`Coming 2027` / `2027 陸續公開`) with corner crop marks and quiet monoline motifs, ready for approved launch assets in `assets/work/`.
- **`services.html`** — Interactive 3-part stepped view (`Four Services` / `四大服務` → `Schools & Arts` / `合作團體` → `Workflow` / `合作流程` → `2027 Pricing`).
- **`pricing.html`** — 2027 Founding Partner / Standard pricing ledger with explicit `+ Details` / `− Hide` toggles, clean 3-column layout, bilingual reference notes, and direct `Enquire →` handoff.
- **`contact.html`** — Direct contact desk (**Justin Chung** & **Venesse**) and WhatsApp / Email / Copy Message composer.

## Custom Fonts & Real Work Images

- Drop licensed `.woff2` / `.otf` / `.ttf` fonts into [`assets/fonts/`](assets/fonts/README.txt).
- Drop approved screenshots, posters, or concert photos into [`assets/work/`](assets/work/README.txt).

## Accessibility & UX

- Skip-to-content link, `16px` base font size, WCAG AA+ contrast, visible `2px` focus rings, ≥ `40–44px` tap targets, and `prefers-reduced-motion` support.
- Darker sage-charcoal default (`#262E2A` / `#F7FFF9` / `#92B09A`) with 1-click Mint-White Light toggle (`#92B09A` filled & outline buttons), WCAG AA+ contrast verified on text & CTAs, `?v=4.6` asset cache-busting, and calm same-tone gradient mist transitions across all 5 routes.

## Local Preview

```bash
python3 -m http.server 8000
```

Open `http://127.0.0.1:8000/`.
