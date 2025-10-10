// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const csp = [
  "default-src 'self'",
  // Next.js runtime/webpack ve ölçüm/3P scriptleriniz için izinler:
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https:",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Trusted Types → Next.js webpack’i için ZORUNLU:
  "trusted-types nextjs#bundler default",
  "require-trusted-types-for 'script'",
  // İsteğe bağlı:
  "upgrade-insecure-requests"
].join('; ');

export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  // CSP
  res.headers.set('Content-Security-Policy', csp);
  // Diğer güvenlik başlıkları
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('X-Frame-Options', 'SAMEORIGIN');
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.headers.set(
    'Permissions-Policy',
    "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  );
  res.headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  res.headers.set('Cross-Origin-Resource-Policy', 'same-origin');
  res.headers.set('X-DNS-Prefetch-Control', 'on');
  res.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  return res;
}

// HTML dönen tüm route’lar (asset’ler hariç)
export const config = {
  matcher: [
    // _next/static ve medya dosyalarını hariç tut
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|css|js)).*)',
  ],
};
