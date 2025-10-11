// app/sitemap.js
import { services } from "@/lib/data";

const site = "https://sahneva.com";

export default function sitemap() {
  const now = new Date().toISOString();

    const singles = [
    "/",
    "/podyum-kiralama",
    "/led-ekran-kiralama",
    "/ses-isik-sistemleri",
    "/cadir-kiralama",
    "/masa-sandalye-kiralama",
    "/hakkimizda",
    "/hizmetler",  
    "/iletisim",
    "/sss",
  ];

  // Servisleri slug'larına göre ekle (lib/data.js içinde slug'lar doğruysa yeterli)
  const servicePaths = (services ?? []).map((s) => `/${s.slug}`);

  // Tekilleştir
  const uniquePaths = Array.from(new Set([...singles, ...servicePaths]));

  return uniquePaths.map((p) => ({
    url: site + p,
    lastModified: now,
  }));
}
