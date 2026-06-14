import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — Beranda`}
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative h-13 w-13 overflow-hidden rounded-full bg-brand shadow-sm">
        <Image
          src="/logo.png"
          alt={`${site.name} logo`}
          width={55}
          height={55}
          className="object-cover"
        />
      </span>
      <span className="font-display text-xl font-bold tracking-tight text-ink">
        {site.name}
      </span>
    </Link>
  );
}
