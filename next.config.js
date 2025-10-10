/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    formats: ['image/avif', 'image/webp'],
  },

  async headers() {
    const csp = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'self'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com",
      "connect-src 'self' blob: https://www.google-analytics.com https://region1.google-analytics.com https://stats.g.doubleclick.net",
      "worker-src 'self' blob:",
      "style-src 'self' 'unsafe-inline' blob:",
      "style-src-elem 'self' 'unsafe-inline' blob:",
      "style-src-attr 'unsafe-inline'",
    ].join('; ');

    return [
      {
        source: '/:path*',
        headers: [
          // ✅ HTTPS yönlendirmesi (HSTS)
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },

          // ✅ CSP
          {
            key: 'Content-Security-Policy',
            value: csp,
          },

          // ✅ Clickjacking koruması
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },

          // ✅ MIME tip koruması
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },

          // ✅ COOP ve CORP
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'Cross-Origin-Resource-Policy',
            value: 'same-origin',
          },

          // ✅ XSS önleme ve kaynak izolasyonu
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'require-corp',
          },

          // ✅ Yönlendirme bilgisi kısıtlaması
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },

          // ✅ Gereksiz izinleri kapat
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },

          // ✅ DNS prefetch açık
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // HTTPS’ye yönlendirme (Vercel tarafında çalışır)
      {
        source: '/(.*)',
        has: [{ type: 'host', value: 'sahneva.com' }],
        permanent: true,
        destination: 'https://www.sahneva.com/:1',
      },

      // Sayfa yönlendirmeleri
      { source: '/services', destination: '/hizmetler', permanent: true },
      { source: '/services/podyum', destination: '/podyum-kiralama', permanent: true },
      { source: '/services/led-ekran', destination: '/led-ekran-kiralama', permanent: true },
      { source: '/services/ses-isik', destination: '/ses-isik-kiralama', permanent: true },
      { source: '/contact', destination: '/iletisim', permanent: true },
    ];
  },
};

module.exports = nextConfig;
