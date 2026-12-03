/**
 * Canonical site URL used for Open Graph tags, the sitemap and robots.txt.
 *
 * On Vercel the production domain is injected at build time, so the metadata
 * always follows whatever domain is attached to the project. Set
 * NEXT_PUBLIC_SITE_URL to override it (e.g. a custom domain in local builds).
 */
const fallback = "http://localhost:3000";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : fallback)
).replace(/\/$/, "");

export const SITE_NAME = "Alaa Zayood";
