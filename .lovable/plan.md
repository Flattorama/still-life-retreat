

## Still Life Retreat — Root Domain Website

A single-page placeholder website for Still Life Retreat (stillliferetreat.com), featuring an elegant Art Deco design with deep teal and gold color palette.

### What we'll build

A single scrolling page with these sections in order:
1. **Hero** — Full-viewport with "Still Life Retreat" title, location label, sunburst ornaments, film grain overlay, and Art Deco corner frames
2. **About ("The Retreat")** — Property description in a decorative bordered frame, plus a 4-column feature grid (92 Acres, Spring-Fed Pond, Dark Sky Stargazing, Fire Pit & BBQ)
3. **The Grounds** — 2×2 card grid describing Woodlands & Trails, Meadows & Gardens, The Water, After Dark
4. **The Stay** — Brief framed text about farmhouse accommodation
5. **Event CTA** — Roaring Twenties event promotion with gold CTA button linking to event.stillliferetreat.com
6. **Find Us** — Address display + desaturated Google Maps embed
7. **Footer** — Sunburst ornament, tagline, external links, Lumin8 credit

### Design details
- **Colors**: Deep teal (#0D4A47), near-black (#111410), gold (#C9973A), cream (#F5EDD6)
- **Typography**: Playfair Display (titles), Josefin Sans (labels/CTAs), Lora (body) — loaded from Google Fonts
- **Decorative elements**: All inline SVG — corner brackets, sunbursts, diamond dividers, film grain overlay
- **Animations**: Scroll-reveal fade-up on each section using IntersectionObserver
- **No navigation bar** — simple scroll flow
- **No images** — typography and SVG only
- **All styling is inline** via JavaScript style objects (no Tailwind)

### Implementation
- Port the provided App.jsx directly into `src/routes/index.tsx` as the complete page
- Add Google Fonts import link to the root layout head
- Update OG meta tags: title "Still Life Retreat", description "92 acres of private woodland, meadow, and lake in Durham, Ontario"
- Set body background color to match the design (#111410)

