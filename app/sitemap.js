// app/sitemap.js
import { services } from "@/lib/data";

const site = "https://sahneva.com";

export default function sitemap() {
  const now = new Date().toISOString();

  // Sadece KANONİK kısa yollar ("/hizmetler" ve altı yok)
  const singles = [
    "/",
    "/podyum-kiralama",
    "/led-ekran-kiralama",
    "/ses-isik-sistemleri",
    "/cadir-kiralama",
    "/masa-sandalye-kiralama",
    "/hizmetlerimiz",
    "/hakkimizda",
    "/iletisim",
    "/sss",
  ];

  // Gerekirse slug düzeltmeleri (alias → canonical)
  const CANONICALS = {
    "ses-isik-sistemleri": "ses-isik-kiralama",
    // başka eşlemeler gerekiyorsa buraya ekle
  };

  // Servisleri kısa URL olarak üret ("/slug")
  const serviceShortPaths =
    services?.map((s) => `/${CANONICALS[s.slug] ?? s.slug}`) ?? [];

  // /hizmetler ve /hizmetler/* içerenleri ayıkla, benzersizleştir
  const uniquePaths = Array.from(
    new Set(
      [...singles, ...serviceShortPaths].filter(
        (p) => p !== "/hizmetler" && !p.startsWith("/hizmetler/")
      )
    )
  );

  // Next.js app sitemap çıktısı
  return uniquePaths.map((p) => ({
    url: site + p,
    lastModified: now,
    // changeFrequency: "weekly",   // istersen aç
    // priority: 0.7,               // istersen aç
  }));
}
