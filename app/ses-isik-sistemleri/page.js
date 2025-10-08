import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Ses ve Işık Sistemleri Kiralama | Profesyonel Sahne Çözümleri - Sahneva",
  description:
    "Konser, düğün, festival, kurumsal etkinlikler ve lansmanlar için profesyonel ses ve ışık sistemleri kiralama. Truss, spot, line array, robot ışık, mikser, sis makineleri ve daha fazlası. Türkiye genelinde kurulum ve teknik destek.",
  alternates: {
    canonical: "https://sahneva.com/ses-isik-sistemleri",
  },
};

export default function SesIsikSistemleriPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Görsel */}
      <section className="relative h-[320px] flex items-center justify-center bg-neutral-900 text-white">
        <Image
          src="/img/ses-isik/hero.webp"
          alt="Profesyonel sahne ses ve ışık sistemleri kurulumu"
          fill
          priority
          className="object-cover object-center opacity-60"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            Ses ve Işık Sistemleri Kiralama
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-neutral-200">
            Her ölçekte etkinlik için güçlü ses, etkileyici ışıklar ve profesyonel kurulum hizmetleri.
          </p>
        </div>
      </section>

      {/* Ses Sistemleri Görseli */}
      <section className="container mx-auto px-4 py-10 max-w-5xl">
        <h2 className="text-2xl font-semibold mb-4">🎤 Profesyonel Ses Sistemleri</h2>

        <figure className="mb-6">
          <Image
            src="/img/ses-isik/ses-sistemi.webp"
            alt="Line array ses sistemi kurulumu"
            width={900}
            height={500}
            className="rounded-lg shadow-md object-cover w-full"
          />
          <figcaption className="mt-2 text-sm text-neutral-600 text-center">
            Festival sahnesinde line array ses sistemi kurulumu
          </figcaption>
        </figure>

        <p className="mb-6 leading-relaxed text-neutral-800">
          Bir etkinliğin başarısı, katılımcıların her kelimeyi net duymasıyla başlar...
        </p>
        {/* ... metin devam ediyor */}
      </section>

      {/* Işık Sistemleri Görseli */}
      <section className="container mx-auto px-4 pb-10 max-w-5xl">
        <h2 className="text-2xl font-semibold mb-4">💡 Etkileyici Işık Sistemleri</h2>

        <figure className="mb-6">
          <Image
            src="/img/ses-isik/isik-sistemi.webp"
            alt="RGBW LED spotlar ve hareketli başlıklarla ışıklandırılmış sahne"
            width={900}
            height={500}
            className="rounded-lg shadow-md object-cover w-full"
          />
          <figcaption className="mt-2 text-sm text-neutral-600 text-center">
            RGBW LED spotlar ve hareketli başlıklarla ışıklandırılmış sahne
          </figcaption>
        </figure>

        <p className="mb-6 leading-relaxed text-neutral-800">
          Işıklandırma, bir etkinliğin atmosferini tamamen değiştirebilir...
        </p>
      </section>

      {/* Alt Galeri */}
      <section className="container mx-auto px-4 pb-16 max-w-6xl">
        <h2 className="text-2xl font-semibold mb-6 text-center">📸 Örnek Kurulumlar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {["kurulum", "festival", "konser"].map((name) => (
            <div key={name} className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={`/img/ses-isik/${name}.webp`}
                alt={`${name} sahne kurulumu`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
