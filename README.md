# ACAS Green Energy Technology — website

Vite + React + Tailwind single-page site.

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # serve dist/ locally
```

## Before going live

1. **Web3Forms key**: paste your access key into `WEB3FORMS_ACCESS_KEY` in
   `src/config.js` (free at https://web3forms.com, use info@acasgreenenergy.com).
   The project inquiry form and the review modal both use it. Until then, both
   show a "call or email us" message instead of submitting.
2. **Rebate rules**: the eligibility table lives in `assess()` in
   `src/components/RebateChecker.jsx`. Check it against Solar Victoria / VEU /
   federal program rules when they change.

## Images

Raw photos live in `raw-assets/` (not deployed). To add or replace one:

1. Drop the file in `raw-assets/`, named the way it should be served, e.g.
   `service-solar.jpg`, `team-rodney.png`, `hero-home.jpg`.
2. Run `npm run images`.

The script (`scripts/optimize-images.mjs`, uses sharp) converts everything to
WebP in `public/images/`, resizes by name prefix (`hero-*`/other: 1600px,
`service-*`/`value-*`: 800px, `team-*`/`logo`: 600px, `award-*`: 400px), steps quality
down from 80 until each file is under 150 KB, and writes
`src/image-manifest.json`. The `<Img name="…">` component reads that manifest, so
every image gets the correct `width`/`height` automatically.

`raw-assets/_fetched/` holds the other images downloaded from the old Wix site
that aren't currently used.
