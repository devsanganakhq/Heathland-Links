// The site's public address, used for share images, canonical links and the sitemap.
// On Vercel this is the production domain (heathland-links.vercel.app now, and
// heathlandlinks.com automatically once that domain is attached).
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://heathlandlinks.com");
