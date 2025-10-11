// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        // /iletisim sayfası: Google Maps + Formspree uyumlu başlıklar
        source: "/iletisim",
        headers: [
          // 3. parti iframe ve POST'lar için COEP/COOP gevşet
          { key: "Cross-Origin-Embedder-Policy", value: "unsafe-none" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },

          // Google Maps + Formspree izinleri
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "object-src 'none'",
              "frame-ancestors 'self'",

              // Google Maps iframe
              "frame-src https://www.google.com https://maps.google.com https://www.google.com.tr",

              // Görseller
              "img-src 'self' data: blob: https: https://maps.gstatic.com https://maps.googleapis.com https://www.google.com https://www.google.com.tr",

              // Yazı tipleri ve scriptler
              "font-src 'self' data:",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com",

              // 🔥 Formspree izinleri eklendi
              "connect-src 'self' blob: https://formspree.io https://api.formspree.io https://maps.googleapis.com https://www.google-analytics.com https://region1.google-analytics.com https://stats.g.doubleclick.net",

              // <form action="https://formspree.io/...">
              "form-action 'self' https://formspree.io",

              "worker-src 'self' blob:",
              "style-src 'self' 'unsafe-inline' blob:",
              "style-src-elem 'self' 'unsafe-inline' blob:",
              "style-src-attr 'unsafe-inline'",
            ].join("; "),
          },
        ],
      },

      // Diğer sayfalar için genel güvenlik başlıkları
      {
        source:
          "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },

          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "object-src 'none'",
              "frame-ancestors 'self'",
              "frame-src https://www.google.com https://maps.google.com https://www.google.com.tr",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com",
              "connect-src 'self' blob: https://www.google-analytics.com https://region1.google-analytics.com https://stats.g.doubleclick.net",
              "worker-src 'self' blob:",
              "style-src 'self' 'unsafe-inline' blob:",
              "style-src-elem 'self' 'unsafe-inline' blob:",
              "style-src-attr 'unsafe-inline'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
