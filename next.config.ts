import type { NextConfig } from "next";

const baseHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(self), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const swHeaders = [
  {
    key: "Cache-Control",
    value: "no-cache, no-store, must-revalidate",
  },
  {
    key: "Pragma",
    value: "no-cache",
  },
  {
    key: "Expires",
    value: "0",
  },
  {
    key: "Service-Worker-Allowed",
    value: "/",
  },
];

const htmlNoCacheHeaders = [
  {
    key: "Cache-Control",
    value: "no-cache, no-store, must-revalidate",
  },
  {
    key: "Pragma",
    value: "no-cache",
  },
  {
    key: "Expires",
    value: "0",
  },
];

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: baseHeaders,
      },
      {
        source: "/sw.js",
        headers: swHeaders,
      },
      {
        source: "/(es|en|pt|it|fr|de|pl|hr|tl|id|vi|ko|ml|sw|ht|la)",
        headers: htmlNoCacheHeaders,
      },
      {
        source: "/(es|en|pt|it|fr|de|pl|hr|tl|id|vi|ko|ml|sw|ht|la)/:path*",
        headers: htmlNoCacheHeaders,
      },
      {
        source: "/:locale/embed/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *",
          },
        ],
      },
      {
        source: "/((?!.*embed).*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
