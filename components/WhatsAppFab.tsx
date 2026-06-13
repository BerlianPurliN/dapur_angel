import { WhatsAppIcon } from "@/components/icons";
import { waLink, site } from "@/lib/site";

/** Tombol WhatsApp mengambang yang tampil di seluruh halaman. */
export default function WhatsAppFab() {
  return (
    <a
      href={waLink(`Halo ${site.name}, saya ingin bertanya tentang layanan katering.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
