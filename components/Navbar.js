"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // ESC tuşu ile menüyü kapat
  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  // Scroll olduğunda gölge ver
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobilde rota değişince menüyü kapat
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const active = (href) =>
    pathname === href || (href !== "/" && pathname?.startsWith(href));

  return (
    <header
      className={[
        "fixed top-0 inset-x-0 z-50 transition-colors",
        "border-b",
        scrolled || open
          ? "bg-white/90 backdrop-blur border-neutral-200 shadow-sm"
          : "bg-white border-transparent",
      ].join(" ")}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" aria-label="Sahneva Anasayfa" className="flex items-center gap-2">
            <Image
              src="/img/logo.png"
              alt="Sahneva"
              width={160}
              height={40}
              priority
              className="h-10 w-auto"
            />
          </Link>

          {/* Masaüstü menü */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Ana menü">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={[
                  "relative text-sm font-medium transition",
                  "hover:text-[#815be0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#815be0]/30 rounded",
                  active(href) ? "text-[#815be0]" : "text-neutral-800",
                ].join(" ")}
              >
                {label}
              </Link>
            ))}

            {/* Hizmetler dropdown */}
            <ServicesMenu />

            {/* Sağ CTA */}
            <a
              href="https://wa.me/905453048671"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex items-center rounded-lg bg-[#22c55e] px-3 py-2 text-white text-sm font-semibold hover:opacity-90"
            >
              WhatsApp Teklif
            </a>
          </nav>

          {/* Hamburger (mobil) */}
          <button
            className="md:hidden inline-flex items-center justify-center p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#815be0]/40"
            onClick={() => setOpen((s) => !s)}
            aria-label="Menüyü aç/kapat"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className="sr-only">Menü</span>
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 rounded ${open ? "bg-[#815be0]" : "bg-neutral-800"}`} />
              <span className={`block h-0.5 w-6 rounded ${open ? "bg-[#815be0]" : "bg-neutral-800"}`} />
              <span className={`block h-0.5 w-6 rounded ${open ? "bg-[#815be0]" : "bg-neutral-800"}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobil menü */}
      <div
        id="mobile-menu"
        className={[
          "md:hidden overflow-hidden transition-[max-height] duration-300",
          open ? "max-h-64" : "max-h-0",
          "bg-white border-t border-neutral-200",
        ].join(" ")}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="grid">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={[
                  "py-3 text-base border-b last:border-b-0",
                  active(href) ? "text-[#815be0] font-semibold" : "text-neutral-800",
                ].join(" ")}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

/* Hizmetler Dropdown Bileşeni */
function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const hideDelay = useRef(null);

  const openNow = () => {
    if (hideDelay.current) clearTimeout(hideDelay.current);
    setOpen(true);
  };
  const closeLater = () => {
    hideDelay.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeLater}
      onFocusCapture={openNow}
      onBlurCapture={closeLater}
    >
      <button
        type="button"
        className={[
          "text-sm font-medium transition px-1 py-2 rounded",
          open ? "text-[#815be0]" : "text-neutral-800",
          "hover:text-[#815be0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#815be0]/30"
        ].join(" ")}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        Hizmetler
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 mt-2 w-56 rounded-lg border border-neutral-200 bg-white shadow-lg overflow-hidden"
        >
          <ul className="py-1">
            <li>
              <Link href="/podyum-kiralama" className="block px-4 py-2 hover:bg-neutral-50">Podyum Kiralama</Link>
            </li>
            <li>
              <Link href="/led-ekran-kiralama" className="block px-4 py-2 hover:bg-neutral-50">LED Ekran Kiralama</Link>
            </li>
            <li>
              <Link href="/cadir-kiralama" className="block px-4 py-2 hover:bg-neutral-50">Çadır Kiralama</Link>
            </li>
            <li>
              <Link href="/masa-sandalye-kiralama" className="block px-4 py-2 hover:bg-neutral-50">
                Masa Sandalye Kiralama
              </Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
