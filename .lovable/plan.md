

## Hero Updates — Video Background + Featured Event CTA

### Overview
Two changes to the Hero section in `src/routes/index.tsx`: add a looping video background with dark overlay, and insert a Featured Event CTA card below the "Discover the Grounds" button.

### Changes

**1. Video background setup**
- Create `public/video/` directory and place the user's uploaded video as `hero-bg.mp4`
- Note: No video file has been uploaded yet — the user will need to provide one, or we use the path and it shows the fallback background color until a video is added

**2. Hero section modifications** (lines 173–254 of `src/routes/index.tsx`)

- **Replace** the `radial-gradient` background (line 179) with `background: C.bgDark` as a fallback
- **Insert** a `<video>` element as the first child of the hero `<section>` (autoPlay, muted, loop, playsInline, absolute positioned, objectFit cover, zIndex 0)
- **Insert** a dark gradient overlay div after the video (absolute, zIndex 1)
- **Add `zIndex: 2`** to the decorative border div (line 184)
- **Wrap** all content after the border div (sunburst, label, h1, tagline, button) in a `<div style={{ position: "relative", zIndex: 2 }}>` container
- **Insert** the Featured Event CTA block after the "Discover the Grounds" button (line 253), containing:
  - Gold "Featured Event" badge (absolute positioned at top)
  - Event title: "A Roaring Twenties Night Under the Stars"
  - Date: "Saturday, August 15, 2026"
  - Gold gradient CTA button linking to `https://event.stillliferetreat.com`

**3. Color constants** — add `goldBright: "#F0D68A"` to the `C` palette if not already present (it is already there at line 24, confirmed)

### Technical notes
- No new dependencies needed
- All styling remains inline JS objects
- Film grain overlay (zIndex 9999) stays on top of everything
- The hydration mismatch error in runtime is pre-existing and unrelated to these changes
- The lower "Upcoming Event" section stays unchanged

### File changes
- `src/routes/index.tsx` — modify Hero component (lines 173–254)
- `public/video/` — create directory (video file to be provided by user)

