import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { ButtonAnchor } from "@/components/Button";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  WhatsAppIcon,
  InstagramIcon,
  FacebookIcon,
  TikTokIcon,
} from "@/components/icons";
import {
  site,
  contact,
  social,
  waLink,
  mapsEmbedUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description: `Hubungi ${site.name} untuk pemesanan dan konsultasi. Tersedia via WhatsApp, telepon, dan email. Lihat alamat dan jam operasional kami.`,
};

const contactInfo = [
  {
    Icon: PhoneIcon,
    label: "Telepon",
    value: contact.phoneDisplay,
    href: `tel:${contact.phoneDisplay.replace(/[^+\d]/g, "")}`,
  },
  {
    Icon: MailIcon,
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    Icon: MapPinIcon,
    label: "Alamat",
    value: contact.address,
  },
  {
    Icon: ClockIcon,
    label: "Jam Operasional",
    value: contact.hours,
  },
];

const socialLinks = [
  { href: social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: social.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: social.tiktok, label: "TikTok", Icon: TikTokIcon },
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-black/5 bg-cream-deep py-16 sm:py-20">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="Hubungi Kami"
            title="Mari wujudkan acara Anda bersama kami"
            description="Punya pertanyaan atau ingin memesan? Tim kami siap membantu. Hubungi lewat saluran yang paling nyaman untuk Anda."
          />
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Formulir */}
            <div className="rounded-3xl bg-white p-7 ring-1 ring-black/5 sm:p-9">
              <h2 className="text-2xl font-bold text-ink">Kirim Pesan</h2>
              <p className="mt-2 text-sm text-muted">
                Isi formulir di bawah ini. Pesan akan langsung diteruskan ke
                WhatsApp kami untuk respons yang cepat.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>

            {/* Info kontak */}
            <div className="space-y-8">
              {/* WhatsApp CTA */}
              <div className="rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-7 text-white shadow-lg shadow-brand/20 sm:p-8">
                <WhatsAppIcon className="h-9 w-9" />
                <h2 className="mt-4 text-xl font-bold">
                  Respons tercepat via WhatsApp
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  Chat langsung dengan tim kami untuk konsultasi, ketersediaan,
                  dan penawaran harga.
                </p>
                <div className="mt-6">
                  <ButtonAnchor
                    href={waLink(
                      `Halo ${site.name}, saya ingin bertanya tentang layanan katering.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="lg"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                    Chat Sekarang
                  </ButtonAnchor>
                </div>
              </div>

              {/* Daftar info */}
              <ul className="space-y-4">
                {contactInfo.map(({ Icon, label, value, href }) => (
                  <li
                    key={label}
                    className="flex items-start gap-4 rounded-2xl bg-white p-5 ring-1 ring-black/5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          className="mt-0.5 block text-sm text-muted transition-colors hover:text-brand"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-sm text-muted">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Sosial media */}
              <div className="rounded-2xl bg-white p-5 ring-1 ring-black/5">
                <p className="text-sm font-semibold text-ink">Ikuti Kami</p>
                <div className="mt-3 flex gap-3">
                  {socialLinks.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink ring-1 ring-black/5 transition-colors hover:bg-brand hover:text-white"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Peta Lokasi */}
      <section className="pb-20 sm:pb-24">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="Lokasi"
            title="Temukan kami di sini"
            description={contact.address}
            className="mb-8"
          />
          <div className="overflow-hidden rounded-3xl ring-1 ring-black/5">
            <iframe
              title={`Peta lokasi ${site.name}`}
              src={mapsEmbedUrl}
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full border-0"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
