// components/Footer.js
import Link from "next/link";
import Image from "next/image";

const serviceLinks = [
  { href: "/podyum-kiralama", label: "Podyum Kiralama" },
  { href: "/led-ekran-kiralama", label: "LED Ekran Kiralama" },
  { href: "/cadir-kiralama", label: "Çadır Kiralama" },
  { href: "/masa-sandalye-kiralama", label: "Masa & Sandalye Kiralama" },
  { href: "/ses-isik-sistemleri", label: "Ses & Işık Sistemleri" },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300">
      <div className="container py-12">
        {/* 12 kolonlu sabit grid */}
        <div className="grid items-start grid-cols-1 gap-10 md:grid-cols-12">
          {/* Marka */}
          <div className="md:col-span-4 lg:col-span-4">
            <Link href="/" className="flex items-center gap-2" aria-label="Sahneva Anasayfa">
              {/* Logo beyaz dosyan yoksa /img/logo.png + invert filtre kullan */}
              <Image
                src="/img/logo-white.png"
                alt="Sahneva logosu"
                width={160}
                height={40}
                className="h-10 w-auto"
                priority
              />
              {/* Alternatif:
              <Image src="/img/logo.png" alt="Sahneva logosu" width={160} height={40} className="h-10 w-auto invert brightness-0" />
              */}
            </Link>

            <p className="mt-4 text-sm text-neutral-400 max-w-sm">
              Sahne, podyum, LED ekran, ses–ışık ve kurulum hizmetleri. Türkiye
              genelinde hızlı teslim ve profesyonel teknik ekip.
            </p>

            <a
              href="https://wa.me/905453048671?text=Merhaba%2C+teklif+almak+istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp üzerinden teklif iste"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#15803d] px-4 py-2 text-white font-semibold hover:bg-[#166534] transition"
            >
              <span aria-hidden>💬</span> WhatsApp Teklif
            </a>
          </div>

          {/* Hizmetler */}
          <div className="md:col-span-3">
            <p
              role="heading"
              aria-level={2}
              className="text-white font-semibold mb-3 tracking-wide text-sm uppercase"
            >
              Hizmetler
            </p>
            <nav aria-label="Footer hizmetler">
              <ul className="space-y-2">
                {serviceLinks.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="hover:text-white transition">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Kurumsal */}
          <div className="md:col-span-3">
            <p
              role="heading"
              aria-level={2}
              className="text-white font-semibold mb-3 tracking-wide text-sm uppercase"
            >
              Kurumsal
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/hakkimizda" className="hover:text-white transition">Hakkımızda</Link>
              </li>
              <li>
                <Link href="/projeler" className="hover:text-white transition">Projeler</Link>
              </li>
              <li>
                <Link href="/sss" className="hover:text-white transition">SSS</Link>
              </li>
              <li>
                <Link href="/iletisim" className="hover:text-white transition">İletişim</Link>
              </li>
            </ul>
          </div>

          {/* İletişim */}
          <div className="md:col-span-2">
            <p
              role="heading"
              aria-level={2}
              className="text-white font-semibold mb-3 tracking-wide text-sm uppercase"
            >
              İletişim
            </p>
            <address className="not-italic">
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="tel:+905453048671" className="hover:text-white">+90 545 304 86 71</a>
                </li>
                <li>
                  <a href="mailto:info@sahneva.com" className="hover:text-white">info@sahneva.com</a>
                </li>
                <li className="text-neutral-400">
                  İstanbul / Türkiye – Türkiye geneli hizmet
                </li>
              </ul>
            </address>
          </div>
        </div>

        {/* Alt bant */}
        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-neutral-400">
          © {new Date().getFullYear()} Sahneva. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}
