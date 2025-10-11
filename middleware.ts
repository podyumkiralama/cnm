// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Mobil UA basit tespiti
function isMobile(ua: string) {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(ua)
}

function buildCsp(mobile: boolean) {
  const base = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'self'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    "style-src 'self' 'unsafe-inline' blob:",
    "style-src-elem 'self' 'unsafe-inline' blob:",
    "style-src-attr 'unsafe-inline'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com",
    "connect-src 'self' blob: https://www.google-analytics.com https://region1.google-analytics.com https://stats.g.doubleclick.net",
    "worker-src 'self' blob:"
  ]

  // Desktop’ta Trusted Types ekle, mobilde ekleme
  if (!mobile) {
    base.push("require-trusted-types-for 'script'")
    base.push("trusted-types nextjs#bundler default")
  }

  return base.join('; ')
}

export function middleware(req: NextRequest) {
  const ua = req.headers.get('user-agent') || ''
  const mobile = isMobile(ua)

  const res = NextResponse.next()

  res.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload')
  res.headers.set('Content-Security-Policy', buildCsp(mobile))
  res.headers.set('X-Frame-Options', 'SAMEORIGIN')
  res.headers.set('X-Content-Type-Options', 'nosniff')
  res.headers.set('Cross-Origin-Opener-Policy', 'same-origin')
  res.headers.set('Cross-Origin-Resource-Policy', 'same-origin')
  res.headers.set('Cross-Origin-Embedder-Policy', 'require-corp')
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  res.headers.set('X-DNS-Prefetch-Control', 'on')

  return res
}

// Statik dosyaları ve image optimizer’ı es geç
export const config = {
  matcher: [
    // her şey…
    '/:path*',
    // …ama şunlar hariç
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)',
  ],
}