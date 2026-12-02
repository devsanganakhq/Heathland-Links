# Heathland Links website

A Next.js copy of the live heathlandlinks.com (homepage and privacy policy), with the same design, text and images.

## Where to edit

- Homepage text lists (proof points, features, club benefits, store links, the club enquiry email): `components/content.ts`
- Homepage layout and other copy: `app/page.tsx`
- Privacy policy: `app/privacy-policy/page.tsx`
- Footer (shared): `components/SiteFooter.tsx`
- Page title, description and social share image: `app/layout.tsx`
- All styling: `app/globals.css` (the live site's stylesheet, unminified)
- Images: `public/`
- `reference/`: the original live HTML, kept for comparison

## Run

```bash
npm install
npm run dev
```

Deploy by importing the repo into Vercel (framework preset: Next.js).
