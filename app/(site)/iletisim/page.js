"use client";

import Link from "next/link";

export const metadata = {
  title: "İletişim | Sahneva",
  description:
    "Sahne, podyum, LED ekran ve ses-ışık kiralama talepleriniz için hızlıca iletişime geçin.",
};

export default function ContactPage() {
  return (
    <section className="container pt-20 md:pt-24 pb-14 md:pb-20">
      {/* Başlık */}
      <header className="max-w-2xl">
        <h1 className="scroll-mt-24 md:scroll-mt-28 text-3xl md:text-4xl font-extrabold tracking-tight">
          İletişim
        </h1>
        <p className="mt-2 text-neutral-600">
          Teklif, keşif ya da hızlı bilgi için aşağıdaki kanallardan bize ulaşın.
        </p>
      </header>

      {/* İçerik grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {/* Sol: Hızlı erişim kartı */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Hızlı İletişim</h2>
          <p className="mt-1 text-sm text-neutral-600">
            Hafta içi 09:00–19:00, taleplere aynı gün dönüş.
          </p>

          <div className="mt-5 space-y-3">
            <a
              href="tel:+905453048671"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-white hover:opacity-95"
            >
              📞 Telefonla Ara
            </a>

            <a
              href="https://wa.me/905453048671?text=Merhaba%2C+teklif+almak+istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700"
            >
              💬 WhatsApp’tan Yaz
            </a>

            <a
              href="mailto:info@sahneva.com"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 font-semibold text-white hover:bg-black"
            >
              ✉️ E-posta Gönder
            </a>
          </div>

          {/* Bilgiler */}
          <ul className="mt-6 space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <span>📍</span> İstanbul / Türkiye – Türkiye geneli hizmet
            </li>
            <li className="flex items-center gap-2">
              <span>🕘</span> Çalışma saatleri: Hafta içi 09:00–19:00
            </li>
            <li className="flex items-center gap-2">
              <span>📧</span> <a href="mailto:info@sahneva.com" className="underline underline-offset-2">info@sahneva.com</a>
            </li>
          </ul>
        </div>

        {/* Sağ: Adres & Harita kartı */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Adres & Harita</h2>
          <p className="mt-1 text-sm text-neutral-600">
            Depo ve atölye randevu ile ziyaret edilebilir.
          </p>

          <div className="mt-4">
            <p className="text-sm text-neutral-700">
              <strong>Sahneva</strong> • İstanbul / Türkiye
            </p>

            <Link
              href="https://maps.app.goo.gl/3ZG46zKe7w9nKPa79?g_st=aç"
              target="_blank"
              className="mt-3 inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium hover:bg-neutral-50"
            >
              🗺️ Google Haritalar’da Aç
            </Link>
          </div>

          {/* Yer tutucu harita görseli yerine sade bir embed linki istersen: */}
          <div className="mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl bg-neutral-100 grid place-items-center text-neutral-500 text-sm">
            Harita görüntüsü, harita linkinde açılır.
          </div>
        </div>
      </div>

      {/* SSS’e küçük geçiş (opsiyonel) */}
      <div className="mt-10 text-center">
        <Link
          href="/sss"
          className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-neutral-50"
        >
          ❓ Sık Sorulan Sorular
        </Link>
      </div>

      {/* JSON-LD (opsiyonel, SEO için) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Sahneva",
            url: "https://www.sahneva.com/iletisim",
            telephone: "+90 545 304 8671",
            address: {
              "@type": "PostalAddress",
              addressLocality: "İstanbul",
              addressCountry: "TR",
            },
            sameAs: [
              "https://maps.app.goo.gl/3ZG46zKe7w9nKPa79?g_st=aç",
            ],
            openingHours: "Mo-Fr 09:00-19:00",
            areaServed: "TR",
          }),
        }}
      />
    </section>
  );
}
