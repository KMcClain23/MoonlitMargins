// Master switch for the public marketing site. While true, every public
// page and public API answers with a "not available" 404 (see
// middleware.ts). The admin area, member portal, mobile app APIs, and cron
// jobs are unaffected. To bring the public site back, set this to false
// and deploy.
export const PUBLIC_SITE_HIDDEN = true;

// Everything that must keep working while the public site is hidden. This is
// an allowlist on purpose, so a newly added public route is hidden by
// default rather than leaking out.
const ALWAYS_AVAILABLE_PREFIXES = ["/admin", "/portal", "/api/admin", "/api/portal", "/api/cron"];

// The /api/video-* helpers are used by the admin memories form. robots.txt
// stays readable so crawlers can still visit, see the 404/noindex, and drop
// already-indexed pages.
const ALWAYS_AVAILABLE_PATHS = [
  "/api/video-description",
  "/api/video-published-at",
  "/api/video-thumbnail",
  "/api/video-title",
  "/robots.txt",
  "/icon.svg", // tab icon on the admin and portal pages
];

export function isHiddenPublicPath(pathname: string): boolean {
  if (!PUBLIC_SITE_HIDDEN) return false;
  if (ALWAYS_AVAILABLE_PATHS.includes(pathname)) return false;
  return !ALWAYS_AVAILABLE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

// Self-contained (no site CSS, nav, or links) so it doesn't depend on, or
// reveal, any of the pages it stands in for.
export const HIDDEN_PAGE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Not available</title>
<style>
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0A0A14; color: #EDEDF2; font-family: system-ui, sans-serif; text-align: center; }
main { padding: 24px; }
h1 { margin: 0 0 12px; font-family: Georgia, serif; font-weight: 500; font-size: 28px; }
p { margin: 0; color: #9497AC; }
</style>
</head>
<body><main><h1>This site isn't available</h1><p>Please check back another time.</p></main></body>
</html>`;
