VI-SAGE Custom Fonts Directory
==============================

Drop licensed webfont files from Venesse into this folder:
  - Preferred: .woff2 (smallest, fastest, universal browser support)
  - Also supported: .otf or .ttf

Example filenames:
  CustomDisplay-Regular.woff2
  CustomDisplay-Medium.woff2
  CustomSerif-Italic.woff2
  CustomTC-Regular.woff2
  CustomTC-Medium.woff2

How to activate across all 4 pages:
  1. Place the font file(s) here in /assets/fonts/.
  2. Open /css/styles.css and uncomment the @font-face block at the top,
     updating src: url('../assets/fonts/...') and font-weight values.
  3. Update --font-sans / --font-serif / --font-cjk-sans / --font-cjk-serif
     in :root inside /css/styles.css.

Or simply drop the files here (or send a Google Fonts / Adobe Fonts link)
and tell the AI assistant which role each font plays (Display, Serif Accent,
Body, or Traditional Chinese) — it will wire them up cleanly across every page.
