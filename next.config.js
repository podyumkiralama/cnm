// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // 🔧 Next/Image ayarları — PageSpeed "görüntü boyutundan büyük" uyarılarını azaltır
  images: {
    // Daha isabetli seçim için dar aralıklar
    deviceSizes: [320, 360, 375, 414, 480, 640, 750, 828, 1080, 1200, 1920],
    imageSizes:  [16, 24, 32, 48, 64, 96, 128, 192, 256, 320, 384, 512],
    // Modern formatları tercih et
    formats: ["image/avif", "image/webp"],
    // Dış alan adlarından resim çekeceksen remotePatterns ekle
    // remotePatterns: [{ protocol: "https", hostname: "example.com" }],
  },

  // (opsiyonel) prod’da gereksiz console’ları temizle
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },

  // (opsiyonel) bazı paketlerde import optimizasyonu
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },

  // 🔐 Header ve CSP kuralları
  async headers() {
    return [
      // /iletisim özel — Google Maps ve Formspree izinleri
      {
        source: "/iletisim",
        headers: [
          { key: "Cross-Origin-Embedder-Policy", value: "unsafe-none" },
          { key: "Cross-Origin-Opener-Policy",   value: "same-origin-allow-popups" },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "object-src 'none'",
              "frame-ancestors 'self'",

              // Google Maps iframe
              "frame-src https://www.google.com https://maps.google.com https://www.google.com.tr",

              // Görseller (Maps dahil)
              "img-src 'self' data: blob: https: https://maps.gstatic.com https://maps.googleapis.com https://www.google.com https://www.google.com.tr",

              "font-src 'self' data:",

              // GA4 / gtag.js
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com",

              // Formspree + GA endpoints + Maps API
              "connect-src 'self' blob: https://formspree.io https://api.formspree.io https://maps.googleapis.com https://www.google-analytics.com https://region1.google-analytics.com https://stats.g.doubleclick.net",

              // HTML form post
              "form-action 'self' https://formspree.io",

              "worker-src 'self' blob:",
              "style-src 'self' 'unsafe-inline' blob:",
              "style-src-elem 'self' 'unsafe-inline' blob:",
              "style-src-attr 'unsafe-inline'",
            ].join("; "),
          },
        ],
      },

      // Genel kurallar (statik dosyalar hariç)
      {
        source: "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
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

              // Gerekirse başka iframe kaynakları buraya
              "frame-src https://www.google.com https://maps.google.com https://www.google.com.tr",

              // Tüm görseller için güvenli
              "img-src 'self' data: blob: https:",

              "font-src 'self' data:",

              // GA4 / gtag.js
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com",

              // GA ölçüm uçları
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
