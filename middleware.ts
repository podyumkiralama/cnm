// middleware.ts
import { NextResponse, type NextRequest } from 'next/server'

// — CSP (Trusted Types YOK — hata yapmayan sürüm)
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  // Google Analytics/Tag Manager kullanıyorsan script/connect izinleri:
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com",
  "connect-src 'self' blob: https://www.google-analytics.com https://region1.google-analytics.com https://stats.g.doubleclick.net",
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline' blob:",
  "style-src-elem 'self' 'unsafe-inline' blob:",
  "style-src-attr 'unsafe-inline'",
  // ❌ Trusted Types SATIRLARI BİLEREK YOK (hata verdiriyordu)
  // "require-trusted-types-for 'script'",
  // "trusted-types nextjs#bundler default"
].join('; ')

export function middleware(req: NextRequest) {
  const res = NextResponse.next()

  // Güvenlik başlıkları
  res.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload')
  res.headers.set('Content-Security-Policy', csp)
  res.headers.set('X-Frame-Options', 'SAMEORIGIN')
  res.headers.set('X-Content-Type-Options', 'nosniff')
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  res.headers.set('Cross-Origin-Opener-Policy', 'same-origin')
  res.headers.set('Cross-Origin-Resource-Policy', 'same-origin')
  res.headers.set('Cross-Origin-Embedder-Policy', 'require-corp')
  res.headers.set('X-DNS-Prefetch-Control', 'on')

  return res
}

// Statik dosyaları hariç tut (performans ve gereksiz header set etmemek için)
export const config = {
  matcher: [
    // _next, favicon, robots, sitemap dışındakiler
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)',
  ],
}
