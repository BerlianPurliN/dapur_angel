import Image from "next/image";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { ButtonLink, ButtonAnchor } from "@/components/Button";
import {
  WhatsAppIcon,
  ArrowRightIcon,
  StarIcon,
  CheckIcon,
} from "@/components/icons";
import {
  services,
  values,
  testimonials,
  partners,
  waLink,
  site,
} from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        {/* Logo besar transparan — layer paling bawah */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden
        >
          <Image
            src="/logo.png"
            alt=""
            width={700}
            height={700}
            className="h-[80%] w-auto max-w-[80%] object-contain opacity-[0.06]"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-dots opacity-40" aria-hidden />
        <div
          className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-light blur-3xl"
          aria-hidden
        />
        <div
          className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-brand-light blur-3xl"
          aria-hidden
        />
        <Container className="relative py-24 sm:py-32">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-light px-4 py-1.5 text-sm font-semibold text-brand">
              <StarIcon className="h-4 w-4" />
              Katering rumahan sejak {site.foundedYear}
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
              {site.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {site.description}
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
              <ButtonLink href="/services" size="lg">
                Pelajari Layanan Kami
                <ArrowRightIcon className="h-5 w-5" />
              </ButtonLink>
              <ButtonAnchor
                href="https://wa.me/6285258770939?text=Halo%20Katering%20Rumahan%2C%20saya%20ingin%20konsultasi%20untuk%20acara%20saya."
                variant="secondary"
                size="lg"
                target="_blank"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                Pesan via WhatsApp
              </ButtonAnchor>
            </div>

            <dl className="mt-14 grid w-full max-w-xl grid-cols-3 gap-6">
              {[
                { value: "5+", label: "Tahun pengalaman" },
                { value: "1000+", label: "Client terlayani" },
                { value: "4,9★", label: "Rating pelanggan" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <dt className="font-display text-3xl font-bold text-brand sm:text-4xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs text-muted sm:text-sm">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Sekilas Tentang Kami */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="order-2 grid grid-cols-2 gap-4 lg:order-1">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="rounded-2xl bg-white p-5 ring-1 ring-black/5"
                >
                  <CheckIcon className="h-6 w-6 text-brand" />
                  <h3 className="mt-3 text-base font-bold text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeading
                align="left"
                eyebrow="Tentang Kami"
                title="Kehangatan masakan rumah, untuk setiap momen Anda"
                description={`${site.name} berawal dari dapur rumah pada tahun ${site.foundedYear}, dengan satu keyakinan: makanan terbaik adalah yang dimasak dengan hati. Kini kami melayani kebutuhan katering harian hingga acara spesial dengan standar yang sama.`}
              />
              <div className="mt-7">
                <ButtonLink href="/about" variant="ghost">
                  Selengkapnya tentang kami
                  <ArrowRightIcon className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Highlight Layanan */}
      <section className="bg-cream-deep py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Layanan Kami"
            title="Solusi katering untuk setiap kebutuhan"
            description="Dari makan siang harian hingga prasmanan acara besar, kami siap membantu."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/services" variant="secondary">
              Lihat detail semua layanan
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Testimoni */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Testimoni"
            title="Apa kata pelanggan kami"
            description="Kepercayaan mereka adalah bahan utama dari setiap masakan kami."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="flex h-full flex-col rounded-2xl bg-white p-7 ring-1 ring-black/5"
              >
                <div className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="h-4 w-4" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/80">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-black/5 pt-4">
                  <p className="text-sm font-bold text-ink">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Mitra */}
          <div className="mt-16">
            <p className="text-center text-sm font-medium uppercase tracking-widest text-muted">
              Dipercaya oleh
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {partners.map((partner) => (
                <span
                  key={partner}
                  className="font-display text-lg font-semibold text-ink/40"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-20 sm:pb-24">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-dark px-8 py-14 text-center shadow-xl shadow-brand/20 sm:px-14 sm:py-16">
            <div className="absolute inset-0 bg-dots opacity-10" aria-hidden />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Siap menyajikan yang terbaik untuk acara Anda?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                Hubungi kami sekarang untuk konsultasi gratis dan dapatkan
                penawaran menu sesuai kebutuhan Anda.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonAnchor
                  href={waLink(
                    `Halo ${site.name}, saya ingin konsultasi untuk acara saya.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="lg"
                >
                  <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                  Konsultasi Gratis
                </ButtonAnchor>
                <ButtonLink
                  href="/contact"
                  size="lg"
                  className="bg-white/15 text-white ring-1 ring-white/30 hover:bg-white/25"
                >
                  Hubungi Kami
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
