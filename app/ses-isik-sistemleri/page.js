// app/ses-isik-sistemleri/page.js
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Ses ve Işık Sistemleri Kiralama | Profesyonel Sahne Çözümleri - Sahneva",
  description:
    "Konser, düğün, festival ve kurumsal etkinliklerde profesyonel ses ve ışık sistemleri kiralama. Truss, spot, line array, robot ışık, mikser, sis makineleri ve teknik destek hizmetleriyle Türkiye genelinde kurulum yapıyoruz.",
  alternates: {
    canonical: "https://sahneva.com/ses-isik-sistemleri",
  },
};

export default function SesIsikSistemleriPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* HERO */}
      <section className="relative h-[340px] sm:h-[420px] flex items-center justify-center bg-neutral-900 text-white overflow-hidden">
        <Image
          src="/img/ses-isik/hero.webp"
          alt="Profesyonel sahne ses ve ışık sistemleri kurulumu"
          fill
          priority
          className="object-cover object-center opacity-60"
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"  {/* ✅ burada artık başında / yok */}
        /> {/* ✅ etiket burada self-close ile biter */}

        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl sm:text-5xl font-bold mb-3">
            Ses ve Işık Sistemleri Kiralama
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base opacity-90">
            Konser, düğün, kurumsal etkinlikler için truss, robot ışık, line array, mikser ve teknik ekip.
          </p>
        </div>
      </section>

      {/* İçerik */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-4">Çözümlerimiz</h2>
        <ul className="list-disc pl-5 space-y-1 text-neutral-700">
          <li>Line Array &amp; Subwoofer sistemleri</li>
          <li>DMX kontrollü robot ışık ve sahne spotları</li>
          <li>Truss ve rigging kurulum</li>
          <li>Dijital/analog mikser, kablosuz mikrofon</li>
          <li>Kurulum, test ve teknik operasyon</li>
        </ul>

        <div className="mt-8">
          <Link
            href="/iletisim"
            className="inline-block rounded-xl px-5 py-3 bg-black text-white hover:opacity-90"
          >
            Teklif Al
          </Link>
        </div>
      </section>
    </main>
  );
}
