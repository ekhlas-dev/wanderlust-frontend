function getApiOrigin() {
  const raw =
    process.env.NEXT_PUBLIC_API_URL || process.env.API_URL || "";
  try {
    return new URL(raw).origin;
  } catch {
    return "http://localhost:5000";
  }
}

const apiOrigin = getApiOrigin();

// Content-Security-Policy notes:
// - script-src/style-src keep 'unsafe-inline' because Next.js emits inline
//   bootstrap/RSC scripts without a nonce; external, embedded, and
//   object/plugin content remains blocked (script-src 'self', object-src
//   'none', frame-ancestors 'none'). Moving to nonce-based CSP is a
//   separate change requiring per-request middleware.
// - connect-src is limited to this origin plus the Express backend origin.
// - img-src allows https image avatars (profile page) and local assets;
//   destination imagery itself is additionally host-validated in code.
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self' data:",
  `connect-src 'self' ${apiOrigin}`,
  "worker-src 'self'",
  ...(process.env.NODE_ENV === "production"
    ? ["upgrade-insecure-requests"]
    : []),
].join("; ");

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  experimental: {
    agentFeedback: true,
  },

  cacheComponents: true,
  partialPrefetching: true,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
