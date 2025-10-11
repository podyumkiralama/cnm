// app/sitemap.js
import { services } from "@/lib/data";

const site = "https://sahneva.com";

export default function sitemap() {
  const now = new Date().toISOString();

  // Kanonik tekil sayfalar + HİZMETLER (liste sayfası)
  const singles = [
    "/",
    "/hizmetler",            // ✅ indekslenecek
    "/podyum-kiralama",
    "/led-ekran-kiralama",
    "/ses-isik-sistemleri",
    "/cadir-kiralama",
    "/masa-sandalye-kiralama",
    "/hakkimizda",
    "/iletisim",
    "/sss",
  ];

  // Servis slug’larını da kısa URL’lerle ekle (çakışma olursa set tekilleştirir)
  const servicePaths = (services ?? []).map((s) => `/${s.slug}`);

  // Tekilleştir
  const uniquePaths = Array.from(new Set([...singles, ...servicePaths]));

  return uniquePaths.map((p) => ({
    url: site + p,
    lastModified: now,
  }));
}
