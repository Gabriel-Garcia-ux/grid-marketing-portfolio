import type { NextConfig } from "next";

// Regras do navegador: de onde o site pode carregar coisas.
// Vídeos: YouTube/Vimeo. Fontes: Google Fonts. O resto vem do próprio site.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https://i.ytimg.com https://img.youtube.com",
  "media-src 'self' blob:",
  "frame-src https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // Páginas antigas que eram cópias: mandam para a versão oficial
    return [
      { source: "/v2", destination: "/", permanent: true },
      { source: "/copia2", destination: "/", permanent: true },
      { source: "/bio", destination: "/grid", permanent: true },
      { source: "/links", destination: "/grid", permanent: true },
    ];
  },
};

export default nextConfig;
