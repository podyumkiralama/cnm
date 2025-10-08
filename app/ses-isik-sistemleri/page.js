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
            Her ölçekte etkinlik için güçlü ses, etkileyici ışıklar ve profesyonel kurulum hizmetleri.
          </p>
        </div>
      </section>

      {/* İçerik Bölümü */}
      <section className="container mx-auto px-4 py-10 max-w-5xl">
        <h2 className="text-2xl font-semibold mb-4">🎤 Profesyonel Ses Sistemleri</h2>
        <p className="mb-6 leading-relaxed text-neutral-800">
          Bir etkinliğin başarısı, katılımcıların her kelimeyi net duymasıyla başlar. Sahneva olarak;
          konserler, kurumsal toplantılar, lansmanlar, düğünler, festivaller, mezuniyet törenleri
          ve mitingler gibi farklı ölçeklerdeki organizasyonlar için en yeni nesil ses sistemlerini
          profesyonel ekipmanlarla sunuyoruz.
        </p>
        <p className="mb-6 leading-relaxed text-neutral-800">
          İhtiyaca göre <strong>line array sistemler</strong>, aktif hoparlörler, subwoofer’lar, monitör sistemleri,
          dijital mikserler ve kablosuz mikrofonlar kullanıyoruz. Bu sayede hem açık hem kapalı
          mekanlarda <strong>temiz, güçlü ve dengeli ses</strong> elde edilir.
        </p>

        <ul className="list-disc list-inside space-y-2 mb-10 text-neutral-700">
          <li>🎶 <strong>Line Array Ses Sistemleri</strong> — Büyük konser, festival ve mitingler için yüksek menzil ve netlik sağlar.</li>
          <li>🔊 <strong>Aktif Hoparlör & Subwoofer</strong> — Orta ölçekli düğün, lansman, mezuniyet gibi etkinlikler için idealdir.</li>
          <li>🎚 <strong>Dijital Mikserler</strong> — Tüm kanalların hassas şekilde kontrol edilmesini sağlar.</li>
          <li>🎤 <strong>Kablosuz Mikrofon Sistemleri</strong> — El, yaka, headset ve kürsü mikrofonlarıyla özgür hareket imkânı.</li>
          <li>👨‍🔧 <strong>Teknik Ekipman Kurulumu</strong> — Tüm sistemler profesyonel ekip tarafından sahneye uygun şekilde kurulur.</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">💡 Etkileyici Işık Sistemleri</h2>
        <p className="mb-6 leading-relaxed text-neutral-800">
          Işıklandırma, bir etkinliğin atmosferini tamamen değiştirebilir. Sahneva’nın sunduğu
          profesyonel ışık sistemleri sayesinde sahneniz yalnızca aydınlanmakla kalmaz,
          izleyicilerde unutulmaz bir görsel deneyim yaratır.
        </p>
        <p className="mb-6 leading-relaxed text-neutral-800">
          Işık sistemlerimiz; truss yapıları üzerine monte edilen RGBW LED spotlar, robot ışıklar,
          hareketli başlıklar, beam & wash efektleri ve duman makineleriyle desteklenir.
          Tüm sistemler DMX kontrolörlerle yönetilir, sahne akışına göre canlı efekt geçişleri yapılır.
        </p>

        <ul className="list-disc list-inside space-y-2 mb-10 text-neutral-700">
          <li>🌈 <strong>RGBW LED Spotlar</strong> — Sahne genel aydınlatması ve atmosfer ışıkları.</li>
          <li>🤖 <strong>Hareketli Başlıklı Robot Işıklar</strong> — Dinamik gösteriler ve canlı sahne efektleri için.</li>
          <li>🌫 <strong>Sis & Duman Makineleri</strong> — Işık efektlerini güçlendirerek sahneye derinlik katar.</li>
          <li>🧰 <strong>Truss Sistemleri</strong> — Işıkların güvenli şekilde yerleştirildiği alüminyum taşıyıcı sistemler.</li>
          <li>🕹 <strong>DMX Kontrol Üniteleri</strong> — Işık senaryolarının programlanması ve canlı yönetimi.</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">📦 Kurulum, Teknik Destek ve Türkiye Geneli Hizmet</h2>
        <p className="mb-6 leading-relaxed text-neutral-800">
          Sahneva, yalnızca ekipman kiralayan bir firma değil; <strong>tam donanımlı bir prodüksiyon ekibidir</strong>.
          Etkinlik alanına gelen uzman ekibimiz, sahne kurulumu, ses & ışık sistemlerinin montajı,
          kablolama, test aşamaları ve canlı teknik yönetim süreçlerini anahtar teslim şekilde yürütür.
        </p>
        <p className="mb-6 leading-relaxed text-neutral-800">
          İstanbul merkezli ekibimiz, Türkiye’nin tüm şehirlerine lojistik altyapımızla hizmet verebilir.
          Açık hava festivalleri, belediye etkinlikleri, özel geceler veya kurumsal lansmanlar fark etmeden
          <strong>her noktaya profesyonel kurulum</strong> ve teknik destek sağlarız.
        </p>

        <h2 className="text-2xl font-semibold mb-4">🎯 Neden Sahneva?</h2>
        <ul className="list-disc list-inside space-y-2 mb-10 text-neutral-700">
          <li>✅ Güncel teknolojiye sahip ekipmanlar</li>
          <li>👷‍♂️ Deneyimli teknik kadro</li>
          <li>🚚 Türkiye genelinde lojistik destek</li>
          <li>📝 İhtiyaca göre özelleştirilen ses & ışık paketleri</li>
          <li>⏱ Hızlı kurulum, zamanında teslim</li>
        </ul>

        {/* CTA */}
        <div className="bg-[#f5f5f5] p-6 rounded-lg text-center">
          <p className="mb-4 text-lg font-medium">
            Etkinliğinizin sesini ve ışığını profesyonellere bırakın ✨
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
