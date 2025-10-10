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
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Scroll durumu
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ESC ile kapatma
  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  // Sayfa değişince menüleri kapat
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Mobil menü açıkken scroll kilidi
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  // Hizmetler dışına tıklama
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
          ? "bg-white/95 backdrop-blur border-neutral-200 shadow-sm"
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

            {/* Hizmetler Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                className={[
                  "text-sm font-medium px-1 py-2 transition rounded",
                  active("/hizmetler") ? "text-[#815be0]" : "text-neutral-800",
                  "hover:text-[#815be0]",
                ].join(" ")}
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

          {/* Hamburger Menü */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded
                       focus:outline-none focus-visible:ring-2 focus-visible:ring-[#815be0]/40"
            aria-label="Menüyü aç/kapat"
          >
            <svg
              className="h-7 w-7 text-neutral-900"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Arka plan karartması (mobil) */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      {/* Mobil Menü */}
      <div
        className={`md:hidden fixed z-50 left-0 right-0 top-16 bg-white
                    border-t border-neutral-200 shadow-lg transition-all duration-300
                    ${mobileOpen ? "max-h-[70vh]" : "max-h-0 overflow-hidden"}`}
      >
        <div className="px-4 py-3 space-y-3 overflow-y-auto">
          <Link
            href="/hakkimizda"
            onClick={() => setMobileOpen(false)}
            className="block py-2 border-b text-neutral-800 font-medium"
          >
            Hakkımızda
          </Link>

          <div>
            <span className="block pb-2 font-semibold text-neutral-900 border-b">
              Hizmetler
            </span>
            <ul className="pl-2 pt-2 space-y-1">
              {serviceLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-sm text-neutral-800 hover:text-[#815be0]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/iletisim"
            onClick={() => setMobileOpen(false)}
            className="block py-2 border-t text-neutral-800 font-medium"
          >
            İletişim
          </Link>

          <a
            href="https://wa.me/905453048671"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center mt-3 rounded-lg bg-[#22c55e] px-3 py-2 text-white text-sm font-semibold hover:opacity-90"
            onClick={() => setMobileOpen(false)}
          >
            WhatsApp Teklif
          </a>
        </div>
      </div>
    </header>
  );
}