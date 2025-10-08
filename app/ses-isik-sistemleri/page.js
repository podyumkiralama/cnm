import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const metadata = {
  title: "Ses ve Işık Sistemleri Kiralama | Sahneva",
  description:
    "Konser, düğün, kurumsal etkinlikler ve lansmanlar için profesyonel ses ve ışık sistemleri kiralama hizmeti. Kurulum ve teknik destek Sahneva güvencesiyle.",
  alternates: {
    canonical: "https://sahneva.com/ses-isik-sistemleri",
  },
};

export default function SesIsikSistemleriPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Bölümü */}
      <section className="relative h-[320px] flex items-center justify-center bg-neutral-900 text-white">
        <Image
          src="/img/ses-isik-hero.webp"
          alt="Profesyonel Ses ve Işık Sistemleri"
          fill
          priority
          className="object-cover object-center opacity-60"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            Ses ve Işık Sistemleri Kiralama
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-neutral-200">
            Profesyonel ses ve ışık sistemleriyle etkinliklerinizi bir üst seviyeye taşıyın.
          </p>
        </div>
      </section>

      {/* İçerik Bölümü */}
      <section className="container mx-auto px-4 py-10 max-w-4xl">
        <h2 className="text-2xl font-semibold mb-4">Profesyonel Ses Sistemleri</h2>
        <p className="mb-6 leading-relaxed text-neutral-800">
          Etkinliklerinizde sesin net, güçlü ve dengeli olması için en yeni nesil
          ses sistemlerini kullanıyoruz. Açık hava konserlerinden kurumsal toplantılara,
          düğünlerden lansmanlara kadar her ölçekteki organizasyona özel çözümler sunuyoruz.
        </p>

        <ul className="list-disc list-inside space-y-2 mb-10 text-neutral-700">
          <li>Line array sistemler (büyük konserler için)</li>
          <li>Aktif hoparlör & subwoofer kombinasyonları</li>
          <li>Monitör sistemleri ve sahne içi seslendirme</li>
          <li>Yaka, el ve kürsü mikrofonu seçenekleri</li>
          <li>Dijital mikser ve ses mühendisliği desteği</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">Etkinliğe Özel Işık Sistemleri</h2>
        <p className="mb-6 leading-relaxed text-neutral-800">
          Sahne atmosferini doğru ışıkla oluşturmak, etkinliğinizin görsel etkisini artırır.
          Sahneva, her ölçekte etkinliğe uygun ışık sistemleri kurulumunu anahtar teslim sağlar.
        </p>

        <ul className="list-disc list-inside space-y-2 mb-10 text-neutral-700">
          <li>RGBW LED spotlar ve sahne aydınlatmaları</li>
          <li>Hareketli başlıklı robot ışıklar</li>
          <li>Truss sistemleri ve askı ekipmanları</li>
          <li>Fog (sis) ve efekt makineleri</li>
          <li>DMX kontrol sistemleri</li>
        </ul>

        <div className="bg-[#f5f5f5] p-5 rounded-lg text-center">
          <p className="mb-3 text-lg font-medium">
            🎤 Her etkinliğe uygun profesyonel ses & ışık çözümleri!
          </p>
          <Link
            href="https://wa.me/905453048671"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-[#22c55e] px-5 py-3 text-white text-sm font-semibold hover:opacity-90"
          >
            WhatsApp'tan Teklif Al
          </Link>
        </div>
      </section>
    </main>
  );
}
