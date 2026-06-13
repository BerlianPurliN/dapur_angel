import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { ButtonAnchor } from "@/components/Button";
import { WhatsAppIcon } from "@/components/icons";
import { site, services, processSteps, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Layanan",
  description: `Layanan ${site.name}: katering harian, nasi box & snack box, prasmanan event, hingga tumpeng & hampers. Lihat detail dan alur pemesanannya.`,
};

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-black/5 bg-cream-deep py-16 sm:py-20">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="Layanan"
            title="Layanan katering lengkap untuk setiap kebutuhan"
            description="Pilih layanan yang sesuai, atau konsultasikan kebutuhan khusus Anda dengan kami."
          />
        </Container>
      </section>

      {/* Daftar detail layanan */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} detailed />
            ))}
          </div>
        </Container>
      </section>

      {/* Alur Kerja */}
      <section className="bg-cream-deep py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Alur Kerja"
            title="Cara memesan, mudah dalam 4 langkah"
            description="Proses sederhana dari konsultasi hingga makanan tiba di lokasi Anda."
          />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.step} className="relative">
                <div className="h-full rounded-2xl bg-white p-7 ring-1 ring-black/5">
                  <span className="font-display text-4xl font-bold text-brand-light">
                    {step.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
                {i < processSteps.length - 1 ? (
                  <span
                    className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center text-brand lg:flex"
                    aria-hidden
                  >
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="rounded-3xl bg-white p-10 text-center ring-1 ring-black/5 sm:p-14">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold text-ink sm:text-4xl">
              Butuh menu atau paket khusus?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Setiap acara itu unik. Ceritakan kebutuhan Anda dan kami akan
              menyusun penawaran yang paling pas.
            </p>
            <div className="mt-8">
              <ButtonAnchor
                href={waLink(
                  `Halo ${site.name}, saya ingin konsultasi menu/paket khusus.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Konsultasi via WhatsApp
              </ButtonAnchor>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
