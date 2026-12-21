const siteUrl =
  process.env.BETTER_AUTH_URL?.replace(/\/+$/, "") ||
  "http://localhost:3000";

const routes = [
  "",
  "/destinations",
  "/help",
  "/terms",
  "/privacy",
  "/signin",
  "/signup",
];

export default function sitemap() {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
  }));
}
