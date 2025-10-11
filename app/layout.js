import "../styles/globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata = {
  metadataBase: new URL("https://sahneva.com"),
  title: {
    default: "Sahneva – Etkinlik Prodüksiyon & Organizasyon",
    template: "%s | Sahneva",
  },
  description:
    "Sahne, podyum, LED ekran, ses-ışık ve kurulum hizmetleri. Türkiye geneli.",
  manifest: "/site.webmanifest",
  alternates: {
    canonical: "https://sahneva.com",
  },
  openGraph: {
    title: "Sahneva – Etkinlik Prodüksiyon & Organizasyon",
    description:
      "Sahne, podyum, LED ekran, ses-ışık ve kurulum hizmetleri. Türkiye geneli.",
    url: "https://sahneva.com",
    siteName: "Sahneva",
    images: ["/img/og.jpg"],
    type: "website",
  },
  robots: { index: true, follow: true },
  twitter: {
    card: "summary_large_image",
    title: "Sahneva – Etkinlik Prodüksiyon & Organizasyon",
    description:
      "Sahne, podyum, LED ekran, ses-ışık ve kurulum hizmetleri. Türkiye geneli.",
    images: ["/img/og.jpg"],
    creator: "@sahneva",
  },
};

// app/layout.jsx
export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <Navbar />
        {/* Navbar h-16 (64px) ise: */}
        <main className="pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
     
        {/* Organization JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Sahneva",
              url: "https://sahneva.com",
              logo: "https://sahneva.com/img/logo.png",
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+90 545 304 8671",
                  contactType: "customer service",
                  areaServed: "TR",
                  availableLanguage: ["Turkish"],
                },
              ],
              sameAs: [
                "https://www.instagram.com/sahneva",
                "https://www.youtube.com/@sahneva"
              ]
            }),
          }}
        />

        {/* LocalBusiness JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Sahneva",
              image: "https://sahneva.com/img/logo.png",
              url: "https://sahneva.com",
              telephone: "+90 545 304 8671",
              address: {
                "@type": "PostalAddress",
                addressLocality: "İstanbul",
                addressCountry: "TR",
              },
              priceRange: "$$",
              openingHours: "Mo-Fr 09:00-19:00",
            }),
          }}
        />

        {/* FAQPage JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Podyum kurulumu ne kadar sürer?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Podyum kurulumu, ölçülere ve zemin koşullarına göre değişmekle birlikte genellikle 1–3 saat arasında tamamlanır. Teknik ekibimiz güvenli ve hızlı montaj yapar.",
                  },
                },
                {
                  "@type": "Question",
                  name: "LED ekranlar dış mekanda kullanılabilir mi?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Evet, IP65 korumalı LED ekranlarımız yağmur ve güneş ışığına karşı dayanıklıdır. Açık hava konserleri, mitingler ve festivaller için güvenle kullanılabilir.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Ses ve ışık sistemlerinde teknik ekip sağlıyor musunuz?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Evet, profesyonel ses ve ışık sistemleri kiralama hizmetimizde her zaman teknik ekip desteği sunuyoruz. Kurulum, canlı yönetim ve etkinlik boyunca anlık destek dahildir.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Çadır kiralamada kurulum ve söküm hizmeti dahil mi?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Evet, çadır kiralama hizmetimizde kurulum ve söküm hizmeti fiyata dahildir. Ayrıca zemin kaplama, güvenlik önlemleri ve yan aksesuarlar da talebe göre eklenebilir.",
                  },
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
