// app/iletisim/page.jsx
import Link from "next/link";

export const metadata = {
  title: "İletişim | Sahneva",
  description:
    "Sahne, podyum, LED ekran ve ses-ışık için hızlı teklif ve destek. Telefon, WhatsApp ve e‑posta ile bize ulaşın.",
  alternates: { canonical: "/iletisim" },
};

const PHONE_DISPLAY = "+90 545 304 86 71";
const PHONE_TEL = "+905453048671";
const MAIL = "info@sahneva.com";
const WHATSAPP_TEXT =
  "Merhaba, etkinlik için teklif almak istiyorum.\nTarih: \nŞehir: \nKişi sayısı: \nHizmetler: ";
const WA_URL = `https://wa.me/${PHONE_TEL.replace("+", "")}?text=${encodeURIComponent(
  WHATSAPP_TEXT
)}`;
const MAPS_URL = "https://maps.app.goo.gl/3ZG46zKe7w9nKPa79?g_st=aç"; // sabit konum

export default function ContactPage() {
  return (
    <>
      {/* HERO */}
      <section className="container py-12 md:py-16">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">İletişim</h1>
        <p className="mt-3 text-neutral-600 max-w-2xl">
          Türkiye geneli kurulumla sahne–podyum, LED ekran ve ses–ışık çözümleri. Ekibimiz
          aynı gün içinde size dönüş yapar.
        </p>
      </section>

      {/* ANA BLOK */}
      <section className="container pb-16 grid gap-8 lg:grid-cols-3">
        {/* SOL SÜTUN: Hızlı kartlar */}
        <div className="space-y-4 lg:col-span-1">
          <ContactCard
            title="Telefon"
            desc="Hemen arayın; ihtiyacınızı birlikte netleştirelim."
          >
            <a
              href={`tel:${PHONE_TEL}`}
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 font-semibold text-white shadow-sm hover:opacity-95"
            >
              <span aria-hidden>📞</span> {PHONE_DISPLAY}
            </a>
          </ContactCard>

          <ContactCard
            title="WhatsApp"
            desc="Teklif, plan ve görselleri hızlıca paylaşın."
          >
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2 font-semibold text-white shadow-sm hover:bg-green-700"
            >
              <span aria-hidden>💬</span> WhatsApp’tan Yaz
            </a>
          </ContactCard>

          <ContactCard title="E‑posta" desc="Teknik çizim ve listeleri gönderebilirsiniz.">
            <a
              href={`mailto:${MAIL}?subject=Sahneva%20Teklif%20Talebi&body=${encodeURIComponent(
                WHATSAPP_TEXT
              )}`}
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-neutral-800 px-4 py-2 font-semibold text-white shadow-sm hover:bg-black"
            >
              <span aria-hidden>✉️</span> {MAIL}
            </a>
          </ContactCard>

          <ContactCard title="Adres" desc={"İstanbul / Türkiye (mobil kurulum)">}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white shadow-sm hover:bg-indigo-700"
            >
              <span aria-hidden>📍</span> Haritada Aç
            </a>
          </ContactCard>

          <ContactCard title="Çalışma Saatleri" desc="Hafta içi 09:00–19:00 / Hafta sonu etkinlik görevi">
            <ul className="mt-3 grid gap-1 text-sm text-neutral-600">
              <li>
                <span className="inline-block w-28 text-neutral-700">Hafta içi</span>
                <span>09:00 – 19:00</span>
              </li>
              <li>
                <span className="inline-block w-28 text-neutral-700">Hafta sonu</span>
                <span>Görev/kurulum</span>
              </li>
            </ul>
          </ContactCard>
        </div>

        {/* SAĞ SÜTUN: Harita + Hızlı formik alanı */}
        <div className="lg:col-span-2 space-y-6">
          {/* Harita kutusu */}
          <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">
            <div className="p-5 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Konum</h2>
                <p className="text-neutral-600">Rotayı Google Haritalar’dan alın.</p>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white shadow-sm hover:bg-indigo-700"
              >
                Haritada Aç
              </a>
            </div>
            <div className="h-64 bg-gradient-to-br from-neutral-200 to-neutral-300 flex items-center justify-center text-neutral-600">
              Harita önizleme – gizliliğiniz için gömülü değil
            </div>
          </div>

          {/* Hızlı Teklif Alanı (form yerine yönlendirme) */}
          <div className="rounded-2xl border bg-white shadow-sm p-5">
            <h2 className="text-lg font-semibold">Hızlı Teklif</h2>
            <p className="text-neutral-600">
              Etkinlik tarihi, şehir, kişi sayısı ve ihtiyaç duyduğunuz hizmetleri yazın.
              Aşağıdaki kısayollardan gönderebilirsiniz.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <a
                href={`mailto:${MAIL}?subject=Sahneva%20Hızlı%20Teklif&body=${encodeURIComponent(
                  WHATSAPP_TEXT
                )}`}
                className="inline-flex items-center justify-center rounded-xl border px-4 py-3 font-medium hover:bg-neutral-50"
              >
                ✉️ E‑posta ile Gönder
              </a>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700"
              >
                💬 WhatsApp ile Gönder
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* JSON‑LD (LocalBusiness) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Sahneva",
            url: "https://sahneva.com/iletisim",
            telephone: PHONE_DISPLAY,
            email: MAIL,
            address: {
              "@type": "PostalAddress",
              addressLocality: "İstanbul",
              addressCountry: "TR",
            },
            areaServed: "TR",
            sameAs: [MAPS_URL, `https://wa.me/${PHONE_TEL.replace("+", "")}`],
          }),
        }}
      />
    </>
  );
}

function ContactCard({ title, desc, children }) {
  return (
    <article className="rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold">{title}</h2>
      {desc && <p className="mt-1 text-neutral-600">{desc}</p>}
      {children}
    </article>
  );
}
