// middleware.ts
import { NextResponse, type NextRequest } from 'next/server'

// Ortak CSP (sıkı)
const baseCsp = [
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
].join('; ')

// /iletisim için: Google Maps gömmeye izin veren CSP
const mapsCsp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  // Maps görselleri & kaynakları
  "img-src 'self' data: blob: https: https://maps.gstatic.com https://maps.googleapis.com https://www.google.com",
  "font-src 'self' data:",
  // İframe izinleri (kritik satır)
  "frame-src https://www.google.com https://maps.google.com",
  // Harita iframe’i genelde script istemez; yine de güvenli tarafta kalalım:
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com",
  "connect-src 'self' blob: https://www.google-analytics.com https://region1.google-analytics.com https://stats.g.doubleclick.net https://maps.googleapis.com",
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline' blob:",
  "style-src-elem 'self' 'unsafe-inline' blob:",
  "style-src-attr 'unsafe-inline'",
].join('; ')

export function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const isIletisim = req.nextUrl.pathname.startsWith('/iletisim')

  // Güvenlik başlıkları (ortak)
  res.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload')
  res.headers.set('X-Frame-Options', 'SAMEORIGIN')
  res.headers.set('X-Content-Type-Options', 'nosniff')
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  res.headers.set('Cross-Origin-Opener-Policy', 'same-origin')
  res.headers.set('Cross-Origin-Resource-Policy', 'same-origin')
  res.headers.set('X-DNS-Prefetch-Control', 'on')

  if (isIletisim) {
    // /iletisim: Maps için CSP + COEP'i kaldır
    res.headers.set('Content-Security-Policy', mapsCsp)
    // COEP kaldırılmazsa üçüncü parti iframe çalışmaz
    res.headers.delete('Cross-Origin-Embedder-Policy') // veya: res.headers.set('Cross-Origin-Embedder-Policy','unsafe-none')
  } else {
    // Diğer sayfalar: sıkı CSP + COEP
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
