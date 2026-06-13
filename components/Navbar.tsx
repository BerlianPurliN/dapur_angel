"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { ButtonAnchor } from "@/components/Button";
import { WhatsAppIcon, MenuIcon, CloseIcon } from "@/components/icons";
import { navItems, waLink, site } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Tutup menu mobile setiap kali rute berubah
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Kunci scroll body saat menu mobile terbuka
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-cream/85 backdrop-blur-md">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Logo />

        {/* Navigasi desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "bg-brand-light text-brand"
                    : "text-ink/70 hover:bg-cream-deep hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <ButtonAnchor
            href={waLink(`Halo ${site.name}, saya ingin bertanya tentang layanan katering.`)}
            target="_blank"
            rel="noopener noreferrer"
            size="md"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Pesan Sekarang
          </ButtonAnchor>
        </div>

        {/* Tombol menu mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-cream-deep md:hidden"
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {/* Panel menu mobile */}
      {open ? (
        <div id="mobile-menu" className="border-t border-black/5 bg-cream md:hidden">
          <ul className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive(item.href)
                      ? "bg-brand-light text-brand"
                      : "text-ink hover:bg-cream-deep"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <ButtonAnchor
                href={waLink(`Halo ${site.name}, saya ingin bertanya tentang layanan katering.`)}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                className="w-full"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Pesan via WhatsApp
              </ButtonAnchor>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
