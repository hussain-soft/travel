# Horizon – Copyright-Free Travel Landing Page Template (CC0 1.0)

A **100% copyright-free**, dependency-free HTML5, CSS3, and vanilla JavaScript landing page template with original copy, geometric SVG icons, and labeled visual media placeholders.

## License & Copyright Status

- **Code, Layout, Copy & SVG Graphics:** Dedicated to the public domain under **CC0 1.0 Universal** (see [LICENSE](./LICENSE)). Free to use, modify, redistribute, and publish for personal or commercial projects with no attribution required.
- **Fonts:** Uses `Inter Tight` and `Instrument Sans` from Google Fonts, both licensed under the **SIL Open Font License 1.1 (OFL)** (free for commercial and personal use). Remove the Google Fonts `<link>` tags if you prefer 100% system fonts.
- **Zero Third-Party Media or Branding:** No stock photos, no third-party trademarks, no brand logos, and no external JavaScript frameworks.

## Structure

- `index.html` — 11-section semantic homepage with labeled `.placeholder-media` slots and `<!-- PLACEHOLDER: ... -->` comments.
- `css/styles.css` — Design tokens (`:root` variables), responsive grid layouts, button hover motion, and placeholder media styles.
- `js/main.js` — Interactive odometer stats, sticky scrollspy index, arc/fan gallery carousel, 3-slide story slider, FAQ accordion, hero media toggle, newsletter validation, and mobile drawer.
- `LICENSE` — CC0 1.0 Universal Public Domain Dedication.

## Swapping Placeholders for Your Own Media

| Section | Slot | Recommended Size |
| :--- | :--- | :--- |
| Hero | Full-bleed background | `1920 × 1080` |
| Hero Promo Card | Video / reel preview | `640 × 400` (`16:10`) |
| About | Left portrait / Right square | `340 × 540` / `440 × 400` |
| Featured Places (×5) | Card photos | `880 × 560` (`16:10`) |
| Packages (×4) | Split card photos | `600 × 600` (`1:1`) |
| Experiences (×6) | Card thumbnails / Style 02 wide | `480 × 400` / `640 × 400` |
| Gallery (×6) | Portrait arc cards | `680 × 850` (`4:5`) |
| Stories (×3) | Client portraits | `560 × 620` (`4:5`) |
| CTA Banner | Full-bleed background | `1920 × 720` |

Replace any `<div class="placeholder-media ...">...</div>` block with your own `<img src="..." alt="..." class="..." style="object-fit: cover;">`.
