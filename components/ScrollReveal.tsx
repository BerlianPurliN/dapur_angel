"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Menerapkan animasi "reveal saat scroll" ke setiap <section> di dalam <main>,
 * tanpa perlu mengubah halaman satu per satu.
 *
 * Perilaku:
 *  - Section yang SUDAH terlihat saat load (mis. hero) langsung tampil → tanpa flash.
 *  - Section di bawah lipatan diberi kondisi awal tersembunyi lalu fade-up saat
 *    masuk viewport.
 *  - Menghormati prefers-reduced-motion & aman bila IntersectionObserver tak ada.
 *  - Di-scan ulang setiap kali rute berubah (client-side navigation).
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main > section")
    );
    if (sections.length === 0) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Fallback: tampilkan semua tanpa animasi
    if (prefersReduced || !("IntersectionObserver" in window)) {
      sections.forEach((el) => el.classList.add("reveal-shown"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-init");
            entry.target.classList.add("reveal-shown");
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    const vh = window.innerHeight;
    sections.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const inView = rect.top < vh && rect.bottom > 0;
      if (inView) {
        // Sudah terlihat → tampil instan, tidak dianimasikan (hindari flash)
        el.classList.add("reveal-shown");
      } else {
        // Di luar viewport → sembunyikan dulu, animasikan saat di-scroll
        el.classList.add("reveal-init");
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
