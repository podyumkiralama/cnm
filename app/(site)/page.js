import Image from "next/image";
import ServicesTabs from "../../components/ServicesTabs";
import ProjectsGallery from "../../components/ProjectsGallery";
import CorporateEvents from "../../components/CorporateEvents";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <div className="full-bleed relative">
        <Image
          src="/img/hero-bg.webp"
          alt="Sahneva etkinlik prodüksiyon sahnesi: ses ve ışık ekipmanlarıyla kurulu sahne"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        <div className="relative z-10 container py-20 md:py-32 text-center">
          {/* Tekil H1 */}
          <h1 className="text-white text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            Etkinlik Prodüksiyon &amp; Ekipman Kiralama
          </h1>

          <p className="text-white/95 text-lg md:text-xl mb-8">
            Türkiye genelinde sahne, podyum, LED ekran, ses-ışık ve kurulum
            hizmetleri. Hızlı teslim, uygun fiyat.
          </p>

          {/* CTA butonları */}
          <div className="flex justify-center gap-4">
            <a
              href="tel:+905453048671"
              className="px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:opacity-90"
            >
              Hemen Ara
            </a>
            <a
              href="https://wa.me/905453048671?text=Merhaba%2C+teklif+almak+istiyorum."
              rel="noopener"
              className="px-6 py-3 rounded-lg bg-green-600 text-white font-semibold hover:opacity-90"
            >
              WhatsApp Teklif
            </a>
          </div>

          {/* --- ROZETLER --- */}
          <ul className="mt-6 grid max-w-3xl mx-auto grid-cols-1 sm:grid-cols-3 gap-3">
            <li className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur">
              <span>⭐</span>
              <span>4.9 Müşteri Memnuniyeti</span>
            </li>
            <li className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur">
              <span>🔧</span>
              <span>Aynı Gün Kurulum</span>
            </li>
            <li className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur">
              <span>👷</span>
              <span>Profesyonel Teknik Ekip</span>
            </li>
          </ul>

          {/* --- ÜCRETSİZ DANIŞMANLIK --- */}
          <div className="mt-10 text-center">
            <div className="text-5xl mb-3">🎧</div>
            {/* Hero içi alt başlık: H3 kalabilir */}
            <h3 className="text-white text-2xl md:text-3xl font-semibold mb-2">
              Organizasyonunuz için Ücretsiz Danışmanlık
            </h3>
            <p className="text-white/90 max-w-3xl mx-auto">
              Etkinliğiniz için en doğru sahne, podyum, ses-ışık ve ekran çözümlerini
              ücretsiz danışmanlık hizmetimizle öğrenin.
            </p>
          </div>
        </div>
      </div>

      {/* HİZMETLER – SEKME (Bileşen içinde H1 olmadığına emin olalım) */}
      <ServicesTabs />

      {/* Galeri (bileşende başlık varsa H2 olmalı) */}
      <ProjectsGallery />

      {/* Bizi Neden Tercih Etmelisiniz */}
      <section className="container py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
          Bizi Neden Tercih Etmelisiniz?
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* 1 */}
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-md transition">
            <span className="text-3xl">⭐</span>
            <h3 className="font-semibold text-lg mt-2 mb-1">Yüksek Müşteri Memnuniyeti</h3>
            <p className="text-sm text-neutral-600">
              Her organizasyonda ortalama %100’e yakın müşteri memnuniyeti sağlıyoruz.
            </p>
          </div>

          {/* 2 */}
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-md transition">
            <span className="text-3xl">⚡</span>
            <h3 className="font-semibold text-lg mt-2 mb-1">Hızlı ve Profesyonel Kurulum</h3>
            <p className="text-sm text-neutral-600">
              Aynı gün içinde sahne, podyum ve ekipmanlarınızı anahtar teslim kuruyoruz.
            </p>
          </div>

          {/* 3 */}
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-md transition">
            <span className="text-3xl">🎤</span>
            <h3 className="font-semibold text-lg mt-2 mb-1">Güncel ve Güçlü Ekipmanlar</h3>
            <p className="text-sm text-neutral-600">
              LED ekran, ses-ışık sistemleri, çadır ve podyum çözümlerinde en yeni teknolojiler.
            </p>
          </div>

          {/* 4 */}
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-md transition">
            <span className="text-3xl">👷</span>
            <h3 className="font-semibold text-lg mt-2 mb-1">Deneyimli Teknik Ekip</h3>
            <p className="text-sm text-neutral-600">
              Güvenli, planlı ve sorunsuz kurulum için profesyonel ekibimiz her zaman yanınızda.
            </p>
          </div>

          {/* 5 */}
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-md transition">
            <span className="text-3xl">💰</span>
            <h3 className="font-semibold text-lg mt-2 mb-1">Uygun Fiyat Garantisi</h3>
            <p className="text-sm text-neutral-600">
              Türkiye genelinde en rekabetçi fiyatlarla kaliteli hizmet sunuyoruz.
            </p>
          </div>

          {/* 6 */}
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-md transition">
            <span className="text-3xl">🚚</span>
            <h3 className="font-semibold text-lg mt-2 mb-1">Türkiye Geneli Hizmet</h3>
            <p className="text-sm text-neutral-600">
              İstanbul’dan Adana’ya, Türkiye’nin her yerinde etkinlik kurulumu yapıyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Kurumsal Etkinlikler (bileşende H1 yoksa sorun yok) */}
      <CorporateEvents />

      {/* --- SIK SORULAN SORULAR --- */}
      <section className="container py-14 md:py-20">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
          Sık Sorulan Sorular
        </h2>

        <div className="space-y-4 max-w-3xl mx-auto">
          {/* 1 */}
          <details className="group border rounded-lg p-4 [&>summary::-webkit-details-marker]:hidden">
            <summary className="flex justify-between items-center cursor-pointer">
              <span className="font-semibold">Podyum kurulumu ne kadar sürer?</span>
              <svg
                className="ml-2 h-5 w-5 shrink-0 text-neutral-800 transition-transform group-open:rotate-90"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M8 5l8 7-8 7" />
              </svg>
            </summary>
            <p className="mt-2 text-neutral-600">
              Podyum kurulumu, ölçülere ve zemin koşullarına göre değişmekle birlikte
              genellikle 1–3 saat arasında tamamlanır. Teknik ekibimiz güvenli ve
              hızlı montaj yapar.
            </p>
          </details>

          {/* 2 */}
          <details className="group border rounded-lg p-4 [&>summary::-webkit-details-marker]:hidden">
            <summary className="flex justify-between items-center cursor-pointer">
              <span className="font-semibold">LED ekranlar dış mekanda kullanılabilir mi?</span>
              <svg
                className="ml-2 h-5 w-5 shrink-0 text-neutral-800 transition-transform group-open:rotate-90"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M8 5l8 7-8 7" />
              </svg>
            </summary>
            <p className="mt-2 text-neutral-600">
              Evet, IP65 korumalı LED ekranlarımız yağmur ve güneş ışığına karşı dayanıklıdır. 
              Açık hava konserleri, mitingler ve festivaller için güvenle kullanılabilir.
            </p>
          </details>

          {/* 3 */}
          <details className="group border rounded-lg p-4 [&>summary::-webkit-details-marker]:hidden">
            <summary className="flex justify-between items-center cursor-pointer">
              <span className="font-semibold">Ses ve ışık sistemlerinde teknik ekip sağlıyor musunuz?</span>
              <svg
                className="ml-2 h-5 w-5 shrink-0 text-neutral-800 transition-transform group-open:rotate-90"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M8 5l8 7-8 7" />
              </svg>
            </summary>
            <p className="mt-2 text-neutral-600">
              Evet, profesyonel ses ve ışık sistemleri kiralama hizmetimizde her zaman teknik ekip
              desteği sunuyoruz. Kurulum, canlı yönetim ve etkinlik boyunca anlık destek dahildir.
            </p>
          </details>

          {/* 4 */}
          <details className="group border rounded-lg p-4 [&>summary::-webkit-details-marker]:hidden">
            <summary className="flex justify-between items-center cursor-pointer">
              <span className="font-semibold">Çadır kiralamada kurulum ve söküm hizmeti dahil mi?</span>
              <svg
                className="ml-2 h-5 w-5 shrink-0 text-neutral-800 transition-transform group-open:rotate-90"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M8 5l8 7-8 7" />
              </svg>
            </summary>
            <p className="mt-2 text-neutral-600">
              Evet, çadır kiralama hizmetimizde kurulum ve söküm hizmeti fiyata dahildir. 
              Ayrıca zemin kaplama, güvenlik önlemleri ve yan aksesuarlar da talebe göre eklenebilir.
            </p>
          </details>
        </div>

        {/* Buton */}
        <div className="text-center mt-8">
          <a
            href="/sss"
            className="inline-block px-6 py-3 bg-primary text-white font-semibold rounded-lg shadow hover:bg-primary/90 transition"
          >
            Tüm Soruları Gör
          </a>
        </div>
      </section>
    </>
  );
} 
