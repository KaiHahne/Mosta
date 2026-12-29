import type { NextConfig } from "next";

// Server-only opt-in for one explicitly trusted development hostname.
const additionalDevOrigin = process.env.MOSTA_DEV_ORIGIN?.trim();

/** Security headers and a deliberately small, CDN-free runtime surface. */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Next.js blocks dev assets on other origins before React can hydrate.
  // Keep LAN access opt-in instead of trusting every network interface.
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    "::1",
    ...(additionalDevOrigin ? [additionalDevOrigin] : []),
  ],
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
