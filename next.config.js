// next.config.mjs
/** @type {import('next').NextConfig} */

const baseConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Cloudflare Pages + next-on-pages ile sorun çıkarmasın diye "standalone" şart değil.
  // Sunucuya deploy etmiyorsak kaldırmak daha güvenli.
  // output: "standalone",

  images: {
    deviceSizes: [320, 360, 375, 414, 480, 640, 750, 828, 1080, 1200, 1920],
    imageSizes:  [16, 24, 32, 48, 64, 96, 128, 192, 256, 320, 384, 512],
    formats: ["image/avif", "image/webp"],
    // remotePatterns: [{ protocol: "https", hostname: "example.com" }],
  },

  compiler: {
    // Prod’da gereksiz console’ları at; error/warn kalsın
    removeConsole:
      process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,

    // Ağır paketleri parça parça içeri al
    modularizeImports: {
      lodash: { transform: "lodash/{{member}}" },
      "date-fns": { transform: "date-fns/{{member}}" },
      "lucide-react": { transform: "lucide-react/dist/esm/icons/{{member}}" }
    },
  },

  experimental: {
    // Next 15 optimizePackageImports: ek paketlerde de tree-shake et
    optimizePackageImports: ["lucide-react", "date-fns", "lodash"],
  },

  async headers() {
    const cspCommon = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'self'",
      // iframe kaynakları (Maps)
      "frame-src https://www.google.com https://maps.google.com https://www.google.com.tr",
      // görseller
      "img-src 'self' data: blob: https: https://maps.gstatic.com https://maps.googleapis.com https://www.google.com https://www.google.com.tr",
      // fontlar
      "font-src 'self' data:",
      // script (GA4 + Next + (ihtiyaç halinde) inline)
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com",
      // bağlantılar (Formspree/GA/Maps)
      "connect-src 'self' blob: https://formspree.io https://api.formspree.io https://maps.googleapis.com https://www.google-analytics.com https://region1.google-analytics.com https://stats.g.doubleclick.net",
      // worker ve stiller
      "worker-src 'self' blob:",
      "style-src 'self' 'unsafe-inline' blob:",
      "style-src-elem 'self' 'unsafe-inline' blob:",
      "style-src-attr 'unsafe-inline'",
    ].join("; ");

    const securityHeaders = [
      { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
      { key: "X-Frame-Options",           value: "SAMEORIGIN" },
      { key: "X-Content-Type-Options",    value: "nosniff" },
      { key: "Referrer-Policy",           value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy",        value: "camera=(), microphone=(), geolocation=()" },
      { key: "Content-Security-Policy",   value: cspCommon },
    ];

    return [
      {
        source: "/iletisim",
        headers: [
          { key: "Cross-Origin-Embedder-Policy", value: "unsafe-none" },
          { key: "Cross-Origin-Opener-Policy",   value: "same-origin-allow-popups" },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
          { key: "Content-Security-Policy",      value: cspCommon },
        ],
      },
      {
        source: "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
        headers: securityHeaders,
      },
    ];
  },
};

// ANALYZE=true npm run build ile bundle grafiğini aç
const withBundleAnalyzer =
  process.env.ANALYZE === "true"
    ? (await import("@next/bundle-analyzer")).default({ enabled: true })
    : (cfg) => cfg;

export default withBundleAnalyzer(baseConfig);
