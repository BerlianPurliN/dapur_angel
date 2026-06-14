import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { ButtonLink } from "@/components/Button";
import { CheckIcon, StarIcon, ArrowRightIcon } from "@/components/icons";
import { site, vision, mission, values, team } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: `Kenali ${site.name} lebih dekat — sejarah, visi & misi, serta nilai-nilai yang kami pegang dalam menyajikan masakan rumahan terbaik.`,
};

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-black/5 bg-cream-deep py-16 sm:py-20">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="Tentang Kami"
            title="Cerita di balik setiap sajian Dapur Angel"
            description="Lebih dari sekadar katering, kami adalah dapur keluarga yang tumbuh bersama kepercayaan pelanggan."
          />
        </Container>
      </section>

      {/* Profil Perusahaan */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div className="space-y-5 text-base leading-relaxed text-muted">
              <h2 className="text-2xl font-bold text-ink">Profil Perusahaan</h2>
              <p>
                {site.name} didirikan pada tahun {site.foundedYear}, bermula dari
                kebiasaan memasak untuk keluarga dan tetangga yang berkembang
                menjadi usaha katering. Apa yang dimulai dari satu dapur rumah
                kini telah melayani ribuan porsi untuk berbagai kebutuhan.
              </p>
              <p>
                Kami percaya bahwa makanan yang baik berasal dari bahan yang
                segar, proses yang bersih, dan ketulusan dalam menyajikannya.
                Filosofi inilah yang kami jaga di setiap pesanan, baik untuk
                makan siang harian maupun jamuan acara besar.
              </p>
              <p>
                Dengan tim yang berpengalaman dan berdedikasi, {site.name} terus
                berkomitmen menghadirkan cita rasa masakan rumahan yang
                konsisten, tepat waktu, dan terjangkau untuk semua kalangan.
              </p>
            </div>

            {/* Highlight angka */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: `${new Date().getFullYear() - site.foundedYear}+`, label: "Tahun melayani" },
                { value: "1000+", label: "Client terlayani" },
                { value: "300+", label: "Acara sukses" },
                { value: "4,9★", label: "Rating pelanggan" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white p-6 text-center ring-1 ring-black/5"
                >
                  <p className="font-display text-3xl font-bold text-brand">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Visi & Misi */}
      <section className="bg-cream-deep py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-8 text-white shadow-lg shadow-brand/20 sm:p-10 lg:col-span-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">
                <StarIcon className="h-4 w-4" />
                Visi
              </span>
              <p className="mt-5 font-display text-2xl font-bold leading-snug">
                {vision}
              </p>
            </div>
            <div className="rounded-3xl bg-white p-8 ring-1 ring-black/5 sm:p-10 lg:col-span-3">
              <h2 className="text-2xl font-bold text-ink">Misi Kami</h2>
              <ul className="mt-6 space-y-4">
                {mission.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <span className="text-base leading-relaxed text-muted">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Nilai-nilai */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Nilai Kami"
            title="Prinsip yang kami pegang"
            description="Empat hal yang menjadi dasar setiap keputusan di dapur kami."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <div
                key={value.title}
                className="rounded-2xl bg-white p-6 ring-1 ring-black/5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light font-display text-lg font-bold text-brand">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Tim */}
      <section className="bg-cream-deep py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Tim Kami"
            title="Orang-orang di balik dapur"
            description="Tim kecil yang berdedikasi untuk setiap piring yang kami sajikan."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div
                key={member.name}
                className="flex flex-col items-center rounded-2xl bg-white p-8 text-center ring-1 ring-black/5"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-dark font-display text-2xl font-bold text-white">
                  {member.initials}
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{member.name}</h3>
                <p className="mt-1 text-sm font-medium text-brand">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 text-center sm:py-24">
        <Container>
          <h2 className="mx-auto max-w-2xl text-3xl font-bold text-ink sm:text-4xl">
            Ingin tahu apa yang bisa kami buat untuk Anda?
          </h2>
          <div className="mt-8">
            <ButtonLink href="/services" size="lg">
              Lihat Layanan Kami
              <ArrowRightIcon className="h-5 w-5" />
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
