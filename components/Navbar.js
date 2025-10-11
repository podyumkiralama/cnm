"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // ESC ile kapat + body scroll kilidi (isteğe bağlı)
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey, { passive: true });
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-colors border-b bg-white border-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" aria-label="Sahneva Anasayfa" className="flex items-center gap-2">
            <img src="/img/logo.png" alt="Sahneva" className="h-10 w-auto" width={160} height={40}/>
          </Link>

          {/* Desktop */}
          <nav className="hidden md:flex items-center gap-6">
            <Link className="text-sm font-medium transition text-neutral-800 hover:text-[#815be0]" href="/hakkimizda">Hakkımızda</Link>
            <div className="relative group">
              <button className="text-sm font-medium px-1 py-2 transition rounded text-neutral-800 hover:text-[#815be0]">
                Hizmetler
              </button>
              <div className="pointer-events-none opacity-0 translate-y-2 group-hover:pointer-events-auto group-hover:opacity-100 group-hover:translate-y-0 transition
                              absolute left-0 top-full mt-2 w-56 rounded-xl border bg-white shadow-lg">
                <ul className="py-2">
                  <li><Link className="block px-3 py-2 text-sm hover:bg-neutral-50" href="/podyum-kiralama">Podyum Kiralama</Link></li>
                  <li><Link className="block px-3 py-2 text-sm hover:bg-neutral-50" href="/led-ekran-kiralama">LED Ekran Kiralama</Link></li>
                  <li><Link className="block px-3 py-2 text-sm hover:bg-neutral-50" href="/ses-isik-sistemleri">Ses & Işık Kiralama</Link></li>
                  <li><Link className="block px-3 py-2 text-sm hover:bg-neutral-50" href="/cadir-kiralama">Çadır Kiralama</Link></li>
                  <li><Link className="block px-3 py-2 text-sm hover:bg-neutral-50" href="/masa-sandalye-kiralama">Masa & Sandalye</Link></li>
                  <li><Link className="block px-3 py-2 text-sm hover:bg-neutral-50" href="/sahne-kiralama">Sahne Kiralama</Link></li>
                </ul>
              </div>
            </div>
            <Link className="text-sm font-medium transition text-neutral-800 hover:text-[#815be0]" href="/iletisim">İletişim</Link>
            <a href="https://wa.me/905453048671" target="_blank" rel="noopener noreferrer"
               className="ml-2 inline-flex items-center rounded-lg px-3 py-2 text-white text-sm font-semibold bg-[#15803d] hover:bg-[#166534] transition">
              WhatsApp Teklif
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden inline-flex items-center justify-center p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#815be0]/40"
            aria-label="Menüyü aç/kapat"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg className="h-7 w-7 text-neutral-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile panel: transform/opacity — reflow YOK */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobil menü"
        className={[
          "md:hidden fixed z-50 left-0 right-0 top-16 rounded-b-2xl border-t border-neutral-200 bg-white shadow-lg will-change-transform transition-transform duration-300",
          open ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0 pointer-events-none"
        ].join(" ")}
      >
        <div className="px-4 py-3 max-h-[70vh] overflow-y-auto">
          <Link className="block py-3 border-b text-neutral-800 font-medium" href="/hakkimizda" onClick={()=>setOpen(false)}>Hakkımızda</Link>

          <div className="py-2">
            <p className="px-1 py-2 text-base font-semibold text-neutral-900">Hizmetler</p>
            <ul className="rounded-lg border border-neutral-200 bg-neutral-50">
              <li className="border-b border-neutral-200"><Link className="block px-3 py-2 text-sm hover:bg-neutral-100" href="/podyum-kiralama" onClick={()=>setOpen(false)}>Podyum Kiralama</Link></li>
              <li className="border-b border-neutral-200"><Link className="block px-3 py-2 text-sm hover:bg-neutral-100" href="/led-ekran-kiralama" onClick={()=>setOpen(false)}>LED Ekran Kiralama</Link></li>
              <li className="border-b border-neutral-200"><Link className="block px-3 py-2 text-sm hover:bg-neutral-100" href="/ses-isik-sistemleri" onClick={()=>setOpen(false)}>Ses & Işık Kiralama</Link></li>
              <li className="border-b border-neutral-200"><Link className="block px-3 py-2 text-sm hover:bg-neutral-100" href="/cadir-kiralama" onClick={()=>setOpen(false)}>Çadır Kiralama</Link></li>
              <li className="border-b border-neutral-200"><Link className="block px-3 py-2 text-sm hover:bg-neutral-100" href="/masa-sandalye-kiralama" onClick={()=>setOpen(false)}>Masa & Sandalye Kiralama</Link></li>
              <li><Link className="block px-3 py-2 text-sm hover:bg-neutral-100" href="/sahne-kiralama" onClick={()=>setOpen(false)}>Sahne Kiralama</Link></li>
            </ul>
          </div>

          <Link className="block py-3 border-t text-neutral-800 font-medium" href="/iletisim" onClick={()=>setOpen(false)}>İletişim</Link>
          <a href="https://wa.me/905453048671" target="_blank" rel="noopener noreferrer"
             className="block text-center mt-3 rounded-lg px-3 py-2 text-white text-sm font-semibold bg-[#15803d] hover:bg-[#166534] transition">
            WhatsApp Teklif
          </a>
        </div>
      </div>
    </header>
  );
}
