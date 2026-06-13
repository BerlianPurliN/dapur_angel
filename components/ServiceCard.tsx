import { ServiceGlyph, CheckIcon } from "@/components/icons";
import type { Service } from "@/lib/site";

/**
 * Kartu layanan. `detailed` menampilkan daftar fitur (untuk halaman Layanan);
 * versi ringkas dipakai di Beranda.
 */
export default function ServiceCard({
  service,
  detailed = false,
}: {
  service: Service;
  detailed?: boolean;
}) {
  return (
    <article
      id={service.slug}
      className="group flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-black/5 transition-shadow hover:shadow-lg hover:shadow-brand/5 sm:p-7"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand transition-colors group-hover:bg-brand group-hover:text-white">
        <ServiceGlyph name={service.icon} className="h-6 w-6" />
      </span>

      <h3 className="mt-5 text-xl font-bold text-ink">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {detailed ? service.description : service.short}
      </p>

      {detailed ? (
        <ul className="mt-5 space-y-2.5 border-t border-black/5 pt-5">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-ink/80">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
