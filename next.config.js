// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      // 1) /iletisim: Google Maps + Formspree uyumlu başlıklar
      {
        source: "/iletisim",
        headers: [
          // COEP/COOP'u gevşet: 3. parti iframe ve POST'lar çalışsın
          { key: "Cross-Origin-Embedder-Policy", value: "unsafe-none" },
          { key: "Cross-Origin-Opener-Policy",   value: "same-origin-allow-popups" },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },

          // CSP (origin seviyesinde; path yazma!)
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "object-src 'none'",
              "frame-ancestors 'self'",

              // Google Maps iframe
              "frame-src https://www.google.com https://maps.google.com https://www.google.com.tr",

              // Görseller (Maps kaynakları dâhil)
              "img-src 'self' data: blob: https: https://maps.gstatic.com https://maps.googleapis.com https://www.google.com https://www.google.com.tr",

              "font-src 'self' data:",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com",

              // Formspree + Maps API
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

      // 2) Diğer sayfalar: sıkı ama COEP/COOP eklemiyoruz (3. parti embed bozulmasın)
      {
        source:
          "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
          { key: "X-Frame-Options",           value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options",    value: "nosniff" },
          { key: "Referrer-Policy",           value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy",        value: "camera=(), microphone=(), geolocation=()" },

          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "object-src 'none'",
              "frame-ancestors 'self'",
              // İleride başka sayfalarda iframe gerekir diye genel izin:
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
