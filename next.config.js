// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // ✅ Next/Image ayarları — srcset uyarısı ve LCP optimizasyonu için düzenlendi
  images: {
    deviceSizes: [
      320, 360, 375, 414, 480, 640, 750, 828, 1080, 1200, 1920
    ],
    // 320 kaldırıldı; tekrar hatası önlendi
    imageSizes: [16, 24, 32, 48, 64, 96, 128, 192, 256, 384, 512],
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  // ✅ build çıktısını sadeleştir
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // ✅ Performans optimizasyonları (daha hızlı preload)
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },

  // ✅ W3C valid <link> preconnect örnekleri (doğru kullanımlar)
  headers: async () => {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Link", value: '<https://www.googletagmanager.com>; rel=preconnect; crossorigin' },
          { key: "Link", value: '<https://www.google-analytics.com>; rel=preconnect; crossorigin' },
        ],
      },
    ];
  },
};

export default nextConfig;
