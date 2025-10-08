"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const active = (href) =>
    pathname === href || (href !== "/" && pathname?.startsWith(href));

  return (
    <header
      className={[
        "fixed top-0 inset-x-0 z-50 transition-colors",
        scrolled ? "bg-white/90 backdrop-blur border-b shadow-sm" : "bg-white",
      ].join(" ")}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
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
            {/* Hakkımızda */}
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
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                href="/hizmetler"
                className={[
                  "text-sm font-medium px-1 py-2 transition rounded",
                  active("/hizmetler") ? "text-[#815be0]" : "text-neutral-800",
                  "hover:text-[#815be0]",
                ].join(" ")}
              >
                Hizmetler
              </Link>

              {servicesOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-white border border-neutral-200 rounded-lg shadow-lg z-50">
                  <ul className="py-1">
                    {serviceLinks.map(({ href, label }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className="block px-4 py-2 text-sm text-neutral-800 hover:bg-[#f3f0ff] hover:text-[#815be0]"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* İletişim */}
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

            {/* WhatsApp CTA */}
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
            className="md:hidden inline-flex items-center justify-center p-2 rounded focus:outline-none"
          >
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 rounded ${mobileOpen ? "bg-[#815be0]" : "bg-neutral-800"}`} />
              <span className={`block h-0.5 w-6 rounded ${mobileOpen ? "bg-[#815be0]" : "bg-neutral-800"}`} />
              <span className={`block h-0.5 w-6 rounded ${mobileOpen ? "bg-[#815be0]" : "bg-neutral-800"}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobil Menü */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-neutral-200">
          <div className="container mx-auto px-4 py-3 space-y-2">
            {/* Hakkımızda */}
            <Link
              href="/hakkimizda"
              className={[
                "block py-2 border-b",
                active("/hakkimizda") ? "text-[#815be0] font-semibold" : "text-neutral-800",
              ].join(" ")}
            >
              Hakkımızda
            </Link>

            {/* Hizmetler + Alt Menü */}
            <div>
              <span className="block py-2 font-semibold text-neutral-800">Hizmetler</span>
              <ul className="pl-4 space-y-1">
                {serviceLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="block py-1 text-sm text-neutral-700 hover:text-[#815be0]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* İletişim */}
            <Link
              href="/iletisim"
              className={[
                "block py-2 border-b",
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
              className="block mt-3 text-center rounded-lg bg-[#22c55e] px-3 py-2 text-white text-sm font-semibold hover:opacity-90"
            >
              WhatsApp Teklif
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
