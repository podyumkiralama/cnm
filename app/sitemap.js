// app/sitemap.js
import { services } from "@/lib/data";

const site = "https://sahneva.com";

export default function sitemap() {
  const now = new Date().toISOString();

  const singles = [
    "/",
    "/hizmetler",
    "/podyum-kiralama",
    "/led-ekran-kiralama",
    "/ses-isik-kiralama",
    "/cadir-kiralama",
    "/masa-sandalye-kiralama",
    "/hakkimizda",
    "/iletisim",
    "/sss",
  ];

  const serviceSlugs = services?.map((s) => `/hizmetler/${s.slug}`) ?? [];

  return [
    ...singles.map((p) => ({ url: site + p, lastModified: now })),
    ...serviceSlugs.map((p) => ({ url: site + p, lastModified: now })),
  ];
}
