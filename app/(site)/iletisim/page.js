// app/iletisim/page.jsx
import Link from "next/link";

export const metadata = {
  title: "İletişim | Sahneva",
  description:
    "Sahneva ile hemen iletişime geçin. Telefon, WhatsApp ve e-posta bilgilerimiz burada. Türkiye geneli hızlı kurulum ve profesyonel ekip.",
  alternates: { canonical: "/iletisim" },
};

const MAPS_URL =
  "https://maps.app.goo.gl/3ZG46zKe7w9nKPa79?g_st=aç"; // verdiğin link

export default function ContactPage() {
  return (
    <>
      {/* ---- HERO ---- */}
      <section className="container py-12 md:py-16">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          İletişim
        </h1>
        <p className="mt-3 text-neutral-600 max-w-2xl">
          Etkinlik prodüksiyon, sahne-podyum, LED ekran ve ses-ışık ihtiyaçlarınız
          için bize ulaşın. Türkiye geneli hızlı kurulum.
        </p>
      </section>

      {/* ---- GRID ---- */}
      <section className="container pb-16 grid gap-8 lg:grid-cols-3">
        {/* Sol: İletişim kartları */}
        <div className="space-y-4 lg:col-span-1">
          <article className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Telefon</h2>
            <p className="mt-1 text-neutral-600">
              Hemen arayın; projeniz için en doğru kurguya birlikte karar verelim.
            </p>
            <a
              href="tel:+905453048671"
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 font-semibold text-white hover:opacity-95"
            >
              📞 +90 545 304 86 71
            </a>
          </article>

          <article className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">WhatsApp</h2>
            <p className="mt-1 text-neutral-600">
              Teklif ve görsel paylaşımı için WhatsApp’tan yazabilirsiniz.
            </p>
            <a
              href="https://wa.me/905453048671?text=Merhaba%2C+etkinlik+i%C3%A7in+teklif+almak+istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700"
            >
              💬 WhatsApp’tan Yaz
            </a>
          </article>

          <article className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">E-posta</h2>
            <p className="mt-1 text-neutral-600">
              Teknik çizim / liste göndermek isterseniz:
            </p>
            <a
              href="mailto:info@sahneva.com"
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-neutral-800 px-4 py-2 font-semibold text-white hover:bg-black"
            >
              ✉️ info@sahneva.com
            </a>
          </article>

          <article className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Adres</h2>
            <p className="mt-1 text-neutral-600">
              İstanbul / Türkiye <br />
              (Türkiye geneli mobil kurulum)
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
            >
              📍 Haritada Aç
            </a>
          </article>
        </div>

        {/* Sağ: Harita ve kısa form / not alanı */}
        <div className="lg:col-span-2 space-y-6">
          {/* Harita kartı (gömme yerine buton) */}
          <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">
            <div className="p-5 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Konum</h2>
                <p className="text-neutral-600">
                  Konumu Google Haritalar’da açıp rota alabilirsiniz.
                </p>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
              >
                Haritada Aç
              </a>
            </div>

            {/* Görsel placeholder (istenirse gerçek embed kodu ile değiştirilebilir) */}
            <div className="h-64 bg-gradient-to-br from-neutral-200 to-neutral-300 flex items-center justify-center text-neutral-600">
              Harita önizlemesi — “Haritada Aç”a dokunun
            </div>
          </div>

          {/* Hızlı teklif not alanı (e-posta/WhatsApp’a yönlendirme) */}
          <div className="rounded-2xl border bg-white shadow-sm p-5">
            <h2 className="text-lg font-semibold">Hızlı Not</h2>
            <p className="text-neutral-600">
              Etkinlik tarihi, şehir, tahmini kişi sayısı ve ihtiyaç duyduğunuz
              hizmetleri kısaca yazın; aynı gün dönüş yapalım.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <a
                href="mailto:info@sahneva.com?subject=Sahneva%20Hızlı%20Teklif&body=Etkinlik%20tarihi%3A%0AŞehir%3A%0AKişi%20sayısı%3A%0ATalep%20edilen%20hizmetler%3A"
                className="inline-flex items-center justify-center rounded-lg border px-4 py-3 font-medium hover:bg-neutral-50"
              >
                ✉️ E-posta ile Gönder
              </a>
              <a
                href="https://wa.me/905453048671?text=Etkinlik%20tarihi%3A%0A%C5%9Eehir%3A%0AKi%C5%9Fi%20say%C4%B1s%C4%B1%3A%0ATalep%20edilen%20hizmetler%3A"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700"
              >
                💬 WhatsApp ile Gönder
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* JSON-LD (LocalBusiness) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Sahneva",
            url: "https://www.sahneva.com/iletisim",
            telephone: "+90 545 304 86 71",
            email: "info@sahneva.com",
            address: {
              "@type": "PostalAddress",
              addressLocality: "İstanbul",
              addressCountry: "TR",
            },
            areaServed: "TR",
            sameAs: [MAPS_URL, "https://wa.me/905453048671"],
          }),
        }}
      />
    </>
  );
}
