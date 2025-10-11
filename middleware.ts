// middleware.ts
import { NextResponse, type NextRequest } from 'next/server'

// Ortak CSP (tüm sayfalar)
const baseCsp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  // --- EKLENDİ: genel frame izinleri (Maps embed başka sayfada da kullanılabilir)
  "frame-src https://www.google.com https://maps.google.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com",
  "connect-src 'self' blob: https://www.google-analytics.com https://region1.google-analytics.com https://stats.g.doubleclick.net",
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline' blob:",
  "style-src-elem 'self' 'unsafe-inline' blob:",
  "style-src-attr 'unsafe-inline'",
].join('; ')

// /iletisim için (Maps + Formspree için genişletilmiş)
const mapsCsp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  // Görseller (Maps görselleri)
  "img-src 'self' data: blob: https: https://maps.gstatic.com https://maps.googleapis.com https://www.google.com",
  "font-src 'self' data:",
  // --- KRİTİK: iframe izinleri
  "frame-src https://www.google.com https://maps.google.com",
  // Script zorunlu değil ama GA varsa kalsın
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com",
  // --- EKLENDİ: Formspree ve Maps API çağrıları
  "connect-src 'self' blob: https://www.google-analytics.com https://region1.google-analytics.com https://stats.g.doubleclick.net https://maps.googleapis.com https://formspree.io https://api.formspree.io",
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline' blob:",
  "style-src-elem 'self' 'unsafe-inline' blob:",
  "style-src-attr 'unsafe-inline'",
].join('; ')

export function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const isIletisim = req.nextUrl.pathname.startsWith('/iletisim')

  // Ortak güvenlik başlıkları
  res.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload')
  res.headers.set('X-Frame-Options', 'SAMEORIGIN')
  res.headers.set('X-Content-Type-Options', 'nosniff')
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  res.headers.set('Cross-Origin-Opener-Policy', 'same-origin')
  res.headers.set('Cross-Origin-Resource-Policy', 'same-origin')
  res.headers.set('X-DNS-Prefetch-Control', 'on')

  if (isIletisim) {
    // /iletisim: genişletilmiş CSP + COEP kapalı
    res.headers.set('Content-Security-Policy', mapsCsp)
    res.headers.delete('Cross-Origin-Embedder-Policy')
  } else {
    // Diğer sayfalar: sıkı CSP + COEP açık
    res.headers.set('Content-Security-Policy', baseCsp)
    res.headers.set('Cross-Origin-Embedder-Policy', 'require-corp')
  }

  return res
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)',
  ],
}
