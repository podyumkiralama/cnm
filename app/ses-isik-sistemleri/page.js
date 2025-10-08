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
      {/* HERO */}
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

      {/* SES SİSTEMLERİ */}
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
          Bir etkinliğin başarısı, katılımcıların her kelimeyi net bir şekilde duymasıyla başlar. 
          Bu yüzden Sahneva olarak, her ölçekteki organizasyonlar için en yeni teknolojiye sahip 
          ses sistemleri sunuyoruz. Konserlerden kurumsal lansmanlara, düğünlerden açık hava festivallerine kadar 
          her tür etkinlikte yüksek performanslı hoparlör sistemleri, dijital mikserler, kablosuz mikrofonlar 
          ve sahne monitörleri kullanıyoruz.
        </p>

        <ul className="list-disc list-inside space-y-2 mb-6 text-neutral-800">
          <li>Line Array sistemleri (uzun mesafeli net ses için)</li>
          <li>Dijital ve analog mikser seçenekleri</li>
          <li>Kablosuz & yaka mikrofon sistemleri</li>
          <li>DJ setupları, monitör hoparlörleri</li>
          <li>Kurulum + teknik destek dahil hizmet</li>
        </ul>

        <p className="leading-relaxed text-neutral-800">
          Ses sistemleri, açık alanlarda rüzgar yönüne ve seyirci yoğunluğuna göre konumlandırılır. 
          Bu sayede yankı ve ses bozulması önlenir, her noktaya eşit dağılım sağlanır.
        </p>
      </section>

      {/* IŞIK SİSTEMLERİ */}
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
          Işıklandırma, bir etkinliğin atmosferini tamamen değiştirebilir. Sahneva olarak, konserlerden
          kurumsal lansmanlara kadar her ortam için özel ışık tasarımları sunuyoruz. RGBW LED spotlar, robot
          ışıklar, beam sistemleri ve truss yapılarla sahnenizi büyüleyici bir görünüme kavuşturuyoruz.
        </p>

        <ul className="list-disc list-inside space-y-2 mb-6 text-neutral-800">
          <li>RGBW LED spot sistemleri</li>
          <li>Hareketli başlıklı robot ışıklar</li>
          <li>Beam ışık sistemleri</li>
          <li>Truss taşıyıcı sistem kurulumu</li>
          <li>Sis ve efekt makineleriyle sahne atmosferi güçlendirme</li>
        </ul>

        <p className="leading-relaxed text-neutral-800">
          Tüm ışık sistemleri DMX kontrol üniteleriyle yönetilir. Bu sayede senkronize efektler,
          sahne geçişleri ve gösteri zamanlamaları kusursuz şekilde uygulanır.
        </p>
      </section>

      {/* GALERİ */}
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

      {/* CTA */}
      <section className="bg-[#815be0] py-12 text-center text-white">
        <h3 className="text-2xl font-bold mb-4">Etkinliğiniz İçin Ses ve Işık Sistemleri Hazır</h3>
        <p className="mb-6 text-neutral-100">
          Profesyonel ekipman, teknik destek ve hızlı kurulum ile Sahneva her zaman yanınızda.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/iletisim"
            className="bg-white text-[#815be0] px-6 py-3 rounded-lg font-semibold hover:opacity-90"
          >
            İletişime Geç
          </Link>
          <a
            href="https://wa.me/905453048671?text=Merhaba%2C%20Ses%20ve%20Işık%20Sistemleri%20hakkında%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90"
          >
            WhatsApp Teklif
          </a>
        </div>
      </section>
    </main>
  );
}
