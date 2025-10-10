// components/Navbar.js
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

const serviceLinks = [
  { href: "/podyum-kiralama", label: "Podyum Kiralama" },
  { href: "/led-ekran-kiralama", label: "LED Ekran Kiralama" },
  { href: "/cadir-kiralama", label: "Çadır Kiralama" },
  { href: "/masa-sandalye-kiralama", label: "Masa Sandalye Kiralama" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false); // desktop dropdown
  const [mobileOpen, setMobileOpen] = useState(false);     // mobile menu
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false); // mobile accordion
  const dropdownRef = useRef(null);

  // Scroll gölge/arka plan
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ESC ile kapatma (mobil + desktop dropdown)
  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
        setMobileServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  // Rota değişince menüleri kapat
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  // Body scroll kilidi (mobil menü açıkken)
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // Desktop: dropdown dışına tıklayınca kapat
  useEffect(() => {
    function onClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    }
    if (servicesOpen) document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [servicesOpen]);

  const active = (href) =>
    pathname === href || (href !== "/" && pathname?.startsWith(href));

  return (
    <header
      className={[
        "fixed top-0 inset-x-0 z-50 transition-colors border-b",
        scrolled || mobileOpen
          ? "bg-white/90 backdrop-blur border-neutral-200 shadow-sm"
          : "bg-white border-transparent",
      ].join(" ")}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" aria-label="Sahneva Anasayfa">
            <Image
              src="/img/logo.png"
              alt="Sahneva"
              width={160}
              height={40}
              priority
              className="h-10 w-auto"
            />
          </Link>

          {/* Masaüstü Menü */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/hakkimizda"
              className={[
                "text-sm font-medium transition",
                active("/hakkimizda") ? "text-[#815be0]" : "text-neutral-800",
                "hover:text-[#815be0]",
              ].join(" ")}
            >
              Hakkımızda
            </Link>

            {/* Hizmetler Dropdown (Desktop) */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                className={[
                  "text-sm font-medium px-1 py-2 transition rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#815be0]/30",
                  active("/hizmetler") ? "text-[#815be0]" : "text-neutral-800",
                  "hover:text-[#815be0]",
                ].join(" ")}
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((s) => !s)}
              >
                Hizmetler
              </button>

              {servicesOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-white border border-neutral-200 rounded-lg shadow-lg z-50">
                  <ul className="py-1">
                    {serviceLinks.map(({ href, label }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className="block px-4 py-2 text-sm text-neutral-800 hover:bg-[#f3f0ff] hover:text-[#815be0]"
                          onClick={() => setServicesOpen(false)}
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <Link
              href="/iletisim"
              className={[
                "text-sm font-medium transition",
                active("/iletisim") ? "text-[#815be0]" : "text-neutral-800",
                "hover:text-[#815be0]",
              ].join(" ")}
            >
              İletişim
            </Link>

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
            onClick={() => setMobileOpen((s) => !s)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#815be0]/40"
            aria-label="Menüyü aç/kapat"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 rounded ${mobileOpen ? "bg-[#815be0]" : "bg-neutral-800"}`} />
              <span className={`block h-0.5 w-6 rounded ${mobileOpen ? "bg-[#815be0]" : "bg-neutral-800"}`} />
              <span className={`block h-0.5 w-6 rounded ${mobileOpen ? "bg-[#815be0]" : "bg-neutral-800"}`} />
            </div>
          </button>
        </div>
      </div>

      {/* --- OVERLAY (mobil) --- */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Menüyü kapat"
          onClick={() => setMobileOpen(false)}
          className="md:hidden fixed inset-0 z-40 bg-black/40"
        />
      )}

      {/* Mobil Menü (fixed + kaydırılabilir) */}
      <div
        id="mobile-menu"
        className={[
          "md:hidden fixed z-50 left-0 right-0 top-16",
          "transition-[max-height] duration-300 overflow-hidden",
          mobileOpen ? "max-h-[70vh]" : "max-h-0",
          "bg-white border-t border-neutral-200 rounded-b-2xl shadow-lg",
        ].join(" ")}
        role="dialog"
        aria-modal="true"
        aria-label="Mobil menü"
      >
        <div className="px-4 sm:px-6 lg:px-8 py-3 max-h-[70vh] overflow-y-auto">
          {/* Hakkımızda */}
          <Link
            href="/hakkimizda"
            onClick={() => setMobileOpen(false)}
            className={[
              "block py-3 border-b",
              active("/hakkimizda") ? "text-[#815be0] font-semibold" : "text-neutral-800",
            ].join(" ")}
          >
            Hakkımızda
          </Link>

          {/* Hizmetler (Mobil Akordeon) */}
          <div className="py-2">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((s) => !s)}
              aria-expanded={mobileServicesOpen}
              className="w-full flex items-center justify-between gap-3 py-3 text-base font-semibold text-neutral-900"
            >
              <span>Hizmetler</span>
              <svg
                className={`h-5 w-5 shrink-0 text-neutral-700 transition-transform ${mobileServicesOpen ? "rotate-90" : ""}`}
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
            </button>

            <div
              className={`overflow-hidden transition-[max-height] duration-300 ${mobileServicesOpen ? "max-h-96" : "max-h-0"}`}
            >
              <ul className="mt-1 rounded-lg border border-neutral-200 bg-neutral-50">
                {serviceLinks.map(({ href, label }) => (
                  <li key={href} className="border-b last:border-b-0 border-neutral-200">
                    <Link
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2 text-sm text-neutral-800 hover:bg-[#f3f0ff] hover:text-[#815be0]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* İletişim */}
          <Link
            href="/iletisim"
            onClick={() => setMobileOpen(false)}
            className={[
              "block py-3 border-t",
              active("/iletisim") ? "text-[#815be0] font-semibold" : "text-neutral-800",
            ].join(" ")}
          >
            İletişim
          </Link>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/905453048671"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block text-center rounded-lg bg-[#22c55e] px-3 py-2 text-white text-sm font-semibold hover:opacity-90"
            onClick={() => setMobileOpen(false)}
          >
            WhatsApp Teklif
          </a>
        </div>
      </div>
    </header>
  );
}
