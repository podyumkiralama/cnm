// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // 🔧 Next/Image — daha isabetli boyutlar + modern formatlar
  images: {
    deviceSizes: [320, 360, 375, 414, 480, 640, 750, 828, 1080, 1200, 1920],
    imageSizes:  [16, 24, 32, 48, 64, 96, 128, 192, 256, 320, 384, 512],
    formats: ["image/avif", "image/webp"],
    // remotePatterns: [{ protocol: "https", hostname: "example.com" }],
  },

  // prod’da gereksiz console loglarını at (error/warn kalsın)
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },

  experimental: {
    // ⬇️ En kritik ayar: eski tarayıcı hedeflerini kapat → Legacy JS uyarısı biter
    legacyBrowsers: false,
    // paket importlarını optimize et (siz lucide-react kullanıyorsunuz)
    optimizePackageImports: ["lucide-react"],
  },

  async headers() {
    // Tek bir CSP tanımı oluştur, /iletisim için Maps/Formspree istisnaları ekle
    const cspCommon = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'self'",

      // iframe izinleri (Maps)
      "frame-src https://www.google.com https://maps.google.com https://www.google.com.tr",

      // Görseller (genel + Maps)
      "img-src 'self' data: blob: https: https://maps.gstatic.com https://maps.googleapis.com https://www.google.com https://www.google.com.tr",

      // Fontlar
      "font-src 'self' data:",

      // GA4 / gtag.js
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com",

      // GA ölçüm uçları
      "connect-src 'self' blob: https://www.google-analytics.com https://region1.google-analytics.com https://stats.g.doubleclick.net",

      // Worker ve stiller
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
      // /iletisim — Formspree ve Maps için ek izinler
      {
        source: "/iletisim",
        headers: [
          { key: "Cross-Origin-Embedder-Policy", value: "unsafe-none" },
          { key: "Cross-Origin-Opener-Policy",   value: "same-origin-allow-popups" },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
          {
            key: "Content-Security-Policy",
            value: [
              // Ortak kurallar
              cspCommon,
              // Form gönderimi izni
              "form-action 'self' https://formspree.io",
              // Formspree + Maps API'leri için connect-src genişlet
              "connect-src 'self' blob: https://formspree.io https://api.formspree.io https://maps.googleapis.com https://www.google-analytics.com https://region1.google-analytics.com https://stats.g.doubleclick.net",
            ].join("; "),
          },
        ],
      },

      // Genel — statik yollar haricindeki tüm sayfalar
      {
        source: "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
