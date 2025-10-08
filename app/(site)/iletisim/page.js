export const metadata = { title: "İletişim – FH Sahne" };

export default function ContactPage(){
  return (
    <section className="py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">İletişim</h1>
      <p className="mb-4">Hızlıca teklif almak için formu doldurabilir veya telefon/WhatsApp ile ulaşabilirsiniz.</p>
      <form className="card grid gap-3" action={process.env.NEXT_PUBLIC_FORMSPREE || "https://formspree.io/f/your-id"} method="POST">
        <input name="name" placeholder="Ad Soyad" required className="border p-3 rounded"/>
        <input name="phone" placeholder="Telefon" required className="border p-3 rounded"/>
        <input name="email" placeholder="E-posta (opsiyonel)" type="email" className="border p-3 rounded"/>
        <select name="service" required className="border p-3 rounded">
          <option value="">Hizmet Seçin</option>
          <option>Podyum Kiralama</option>
          <option>LED Ekran Kiralama</option>
          <option>Ses & Işık Sistemleri</option>
        </select>
        <textarea name="message" rows="5" placeholder="Açıklama" className="border p-3 rounded"></textarea>
        <button className="btn btn-primary">Gönder</button>
      </form>
      <p className="mt-3 text-sm">Telefon: <a className="link" href="tel:+905453048671">+90 545 304 8671</a> • E-posta: <a className="link" href="mailto:bilgi@fhsahne.com">bilgi@fhsahne.com</a></p>
    </section>
  );
}

/** Not:
 * Formspree kullanacaksanız .env dosyanıza şunu ekleyin:
 * NEXT_PUBLIC_FORMSPREE=https://formspree.io/f/your-id
 * Kendi SMTP/servisinize göndermek için app/api/quote/route.js dosyasına entegrasyon ekleyin
 */
