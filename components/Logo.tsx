import Link from "next/link";
import { site } from "@/lib/site";

/** Logo berbasis teks (nama brand). Ganti dengan <Image> bila punya logo gambar. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — Beranda`}
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-base font-bold text-white shadow-sm">
        DA
      </span>
      <span className="font-display text-xl font-bold tracking-tight text-ink">
        {site.name}
      </span>
    </Link>
  );
}
