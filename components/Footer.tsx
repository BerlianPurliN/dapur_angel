import Link from "next/link";
import Logo from "@/components/Logo";
import {
  InstagramIcon,
  FacebookIcon,
  TikTokIcon,
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  ClockIcon,
} from "@/components/icons";
import { navItems, contact, social, site } from "@/lib/site";

const socialLinks = [
  { href: social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: social.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: social.tiktok, label: "TikTok", Icon: TikTokIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/5 bg-cream-deep">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {site.tagline}. Katering & masakan rumahan untuk keseharian dan
              momen spesial Anda.
            </p>
            <div className="mt-5 flex gap-3">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink ring-1 ring-black/5 transition-colors hover:bg-brand hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigasi */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div className="sm:col-span-2 lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink">
              Kontak
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span>{contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="h-5 w-5 shrink-0 text-brand" />
                <a
                  href={`tel:${contact.phoneDisplay.replace(/[^+\d]/g, "")}`}
                  className="transition-colors hover:text-brand"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon className="h-5 w-5 shrink-0 text-brand" />
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-brand"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <ClockIcon className="h-5 w-5 shrink-0 text-brand" />
                <span>{contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-black/5 pt-6 text-center text-sm text-muted">
          © {year} {site.name}. Seluruh hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}
