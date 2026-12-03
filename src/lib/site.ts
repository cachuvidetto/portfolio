/**
 * Canonical site URL used for Open Graph tags, the sitemap and robots.txt.
 *
 * Vercel's VERCEL_PROJECT_PRODUCTION_URL can point at a frozen deployment
 * domain (e.g. project-abc123hash.vercel.app), which is a poor canonical URL
 * for search engines. We therefore prefer an explicit NEXT_PUBLIC_SITE_URL,
 * then a real custom domain injected by Vercel, and only then the stable
 * project domain.
 */
const PRODUCTION_URL = "https://portfolio-a-z-pro.vercel.app";

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
// Deployment-specific domains carry a short random hash suffix.
const isDeploymentDomain = vercelUrl
  ? /-[a-z0-9]{8,}\.vercel\.app$/i.test(vercelUrl)
  : false;

const canonical =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelUrl && !isDeploymentDomain ? `https://${vercelUrl}` : "") ||
  (process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000");

export const SITE_URL = canonical.replace(/\/$/, "");

export const SITE_NAME = "Alaa Zayood";
