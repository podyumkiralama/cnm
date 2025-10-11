// components/ClientContactForm.jsx
'use client';
import React from 'react';

export default function ClientContactForm({ endpoint, mail }) {
  const [status, setStatus] = React.useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = React.useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        const json = await res.json().catch(() => ({}));
        setStatus('error');
        setErrorMsg(json?.error || 'Gönderim başarısız oldu. Lütfen tekrar deneyin.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg('Ağ bağlantısında sorun oluştu. Daha sonra tekrar deneyin.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border bg-white shadow-md p-8 space-y-5">
      <h2 className="text-2xl font-bold text-neutral-800 mb-2">Hızlı Teklif Formu</h2>
      <p className="text-neutral-600 text-sm mb-4">
        Etkinlik bilgilerinizi bırakın, aynı gün dönüş yapalım.
      </p>

      <input
        type="text"
        name="name"
        placeholder="Ad Soyad"
        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="E-posta"
        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        required
      />
      <textarea
        name="message"
        placeholder="Etkinlik türü, tarih, şehir, kişi sayısı..."
        className="w-full border rounded-lg p-3 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
        required
      ></textarea>

      {/* Formspree yardımcı alanları (konu + spam koruma) */}
      <input type="hidden" name="_subject" value="Sahneva | Yeni Hızlı Teklif" />
      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70 text-white font-semibold py-3 rounded-lg transition-colors"
      >
        {status === 'loading' ? 'Gönderiliyor…' : 'Gönder'}
      </button>

      {/* Başarı / hata durum mesajları */}
      <div className="min-h-6" aria-live="polite">
        {status === 'success' && (
          <p className="mt-2 text-sm font-medium text-green-700 bg-green-50 border border-green-200 rounded-lg p-3">
            ✅ Başarıyla gönderildi. Teşekkürler! En kısa sürede dönüş yapacağız.
          </p>
        )}
        {status === 'error' && (
          <p className="mt-2 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
            ❌ {errorMsg}
          </p>
        )}
      </div>

      <p className="text-xs text-neutral-500 mt-2">
        Sorun yaşarsanız
        <a href={`mailto:${mail}`} className="underline ml-1">{mail}</a>
        adresine e-posta atabilirsiniz.
      </p>
    </form>
  );
}
