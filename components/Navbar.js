// components/Navbar.js
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/iletisim", label: "İletişim" },  
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // ESC ile menüyü kapat
  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  // Scroll olduğunda arka plan/gölge ver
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
    pathname === href ||
    (href !== "/" && pathname?.startsWith(href));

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
                {/* aktif alt çizgi */}
                <span
                  className={[
                    "absolute -bottom-1 left-0 h-0.5 rounded",
                    "transition-all",
                    active(href) ? "w-full bg-[#815be0]" : "w-0 bg-transparent",
                  ].join(" ")}
                />
              </Link>
            ))}

            {/* Sağdaki CTA: WhatsApp Teklif */}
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

            <a
              href="https://wa.me/905453048671"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#22c55e] px-3 py-2 text-white text-sm font-semibold hover:opacity-90"
            >
              WhatsApp Teklif
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
