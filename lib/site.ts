/**
 * Konfigurasi & konten terpusat untuk website Dapur Angel.
 *
 * 👉 Edit nilai-nilai di file ini untuk mengganti data perusahaan
 *    (nomor WhatsApp, email, alamat, layanan, testimoni, dsb).
 *    Seluruh halaman & komponen membaca datanya dari sini.
 */

export const site = {
  name: "Dapur Angel",
  // Tagline singkat untuk hero & SEO
  tagline: "Masakan Rumahan, Rasa Penuh Cinta",
  description:
    "Dapur Angel adalah layanan katering & masakan rumahan untuk kebutuhan harian, acara keluarga, hingga event spesial. Bahan segar, higienis, dan tepat waktu.",
  // Ganti dengan domain production Anda. Dipakai untuk metadata SEO & Open Graph.
  url: "https://dapurangel.id",
  locale: "id_ID",
  foundedYear: 2015,
} as const;

export const contact = {
  // Nomor WhatsApp format internasional TANPA tanda + atau spasi (cth. 62 untuk Indonesia)
  whatsapp: "6281234567890",
  // Versi tampilan nomor telepon
  phoneDisplay: "+62 812-3456-7890",
  email: "halo@dapurangel.id",
  address: "Jl. Melati No. 12, Kebayoran Baru, Jakarta Selatan 12120",
  hours: "Senin – Sabtu, 08.00 – 20.00 WIB",
} as const;

export const social = {
  instagram: "https://instagram.com/dapurangel",
  facebook: "https://facebook.com/dapurangel",
  tiktok: "https://tiktok.com/@dapurangel",
} as const;

/** Item navigasi utama (Navbar & Footer). */
export const navItems = [
  { href: "/", label: "Beranda" },
  { href: "/about", label: "Tentang Kami" },
  { href: "/services", label: "Layanan" },
  { href: "/contact", label: "Hubungi Kami" },
] as const;

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  features: string[];
  icon: ServiceIcon;
};

export type ServiceIcon = "daily" | "box" | "buffet" | "tumpeng";

/** Layanan yang ditawarkan. */
export const services: Service[] = [
  {
    slug: "katering-harian",
    title: "Katering Harian",
    short: "Paket makan harian untuk karyawan, keluarga, dan anak kos.",
    description:
      "Menu rumahan bergizi yang diganti setiap hari, diantar tepat waktu ke rumah atau kantor Anda. Tersedia paket mingguan dan bulanan dengan harga bersahabat.",
    features: [
      "Menu berganti setiap hari",
      "Pilihan paket mingguan & bulanan",
      "Pengantaran tepat waktu",
      "Bisa request menu khusus",
    ],
    icon: "daily",
  },
  {
    slug: "nasi-box-snack-box",
    title: "Nasi Box & Snack Box",
    short: "Praktis untuk rapat, arisan, pengajian, dan acara kantor.",
    description:
      "Nasi box dan snack box dengan kemasan rapi dan higienis. Cocok untuk berbagai acara, mulai dari rapat kantor hingga acara keluarga, dengan minimal order yang fleksibel.",
    features: [
      "Kemasan rapi & higienis",
      "Beragam pilihan menu",
      "Minimal order fleksibel",
      "Cocok untuk acara kantor & keluarga",
    ],
    icon: "box",
  },
  {
    slug: "prasmanan-event",
    title: "Prasmanan Event",
    short: "Layanan prasmanan untuk pernikahan, ulang tahun, & syukuran.",
    description:
      "Sajian prasmanan lengkap dengan peralatan saji, dekorasi meja, dan tim pramusaji profesional. Kami bantu rancang menu sesuai tema dan jumlah tamu acara Anda.",
    features: [
      "Peralatan saji & dekorasi meja",
      "Tim pramusaji profesional",
      "Konsultasi menu sesuai tema",
      "Skala kecil hingga besar",
    ],
    icon: "buffet",
  },
  {
    slug: "tumpeng-hampers",
    title: "Tumpeng & Hampers",
    short: "Tumpeng nasi kuning dan hampers makanan untuk momen spesial.",
    description:
      "Tumpeng cantik untuk syukuran dan perayaan, serta hampers makanan untuk hadiah di hari spesial. Tampilan menarik dengan cita rasa masakan rumahan yang otentik.",
    features: [
      "Tumpeng nasi kuning & nasi putih",
      "Dekorasi menarik & instagramable",
      "Hampers custom sesuai budget",
      "Pilihan ukuran beragam",
    ],
    icon: "tumpeng",
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

/** Alur kerja / proses pemesanan (halaman Layanan). */
export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Konsultasi",
    description:
      "Hubungi kami via WhatsApp. Ceritakan kebutuhan acara, jumlah porsi, dan anggaran Anda.",
  },
  {
    step: "02",
    title: "Pilih Menu",
    description:
      "Kami bantu susun menu sesuai selera dan tema acara, lengkap dengan estimasi harga.",
  },
  {
    step: "03",
    title: "Konfirmasi & DP",
    description:
      "Setujui penawaran, lakukan pemesanan dengan uang muka, dan jadwal pun terkunci.",
  },
  {
    step: "04",
    title: "Masak & Antar",
    description:
      "Kami masak dengan bahan segar di hari-H dan mengantar tepat waktu ke lokasi Anda.",
  },
];

export type Value = {
  title: string;
  description: string;
};

/** Nilai-nilai perusahaan (halaman Tentang Kami). */
export const values: Value[] = [
  {
    title: "Higienis",
    description:
      "Dapur dan proses masak menjaga standar kebersihan agar makanan aman dikonsumsi.",
  },
  {
    title: "Bahan Segar",
    description:
      "Bahan baku dibeli setiap hari dari pemasok terpercaya untuk rasa terbaik.",
  },
  {
    title: "Tepat Waktu",
    description:
      "Komitmen pada jadwal pengantaran, karena waktu acara Anda sangat berharga.",
  },
  {
    title: "Harga Bersahabat",
    description:
      "Kualitas masakan rumahan dengan harga yang ramah di kantong setiap kalangan.",
  },
];

export const mission: string[] = [
  "Menyajikan masakan rumahan bergizi dengan bahan-bahan segar dan berkualitas.",
  "Memberikan pelayanan ramah, tepat waktu, dan dapat diandalkan untuk setiap pelanggan.",
  "Menjaga standar kebersihan dan keamanan pangan di setiap tahap produksi.",
  "Menghadirkan harga yang terjangkau tanpa mengorbankan kualitas rasa.",
];

export const vision =
  "Menjadi penyedia katering rumahan terpercaya yang menghadirkan kehangatan masakan rumah di setiap meja makan keluarga dan acara di Indonesia.";

export type TeamMember = {
  name: string;
  role: string;
  initials: string;
};

/** Tim inti (halaman Tentang Kami). Sesuaikan dengan tim Anda. */
export const team: TeamMember[] = [
  { name: "Angelina Putri", role: "Founder & Head Chef", initials: "AP" },
  { name: "Budi Santoso", role: "Manajer Operasional", initials: "BS" },
  { name: "Citra Lestari", role: "Koordinator Katering", initials: "CL" },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

/** Testimoni pelanggan (halaman Beranda). */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Katering harian Dapur Angel jadi penyelamat di kantor kami. Rasanya seperti masakan rumah dan selalu tepat waktu!",
    name: "Rina W.",
    role: "HR, PT Sejahtera",
  },
  {
    quote:
      "Prasmanan untuk pernikahan kami sukses besar. Tamu memuji rasanya, penyajiannya pun rapi dan elegan.",
    name: "Dimas & Sari",
    role: "Pasangan Pengantin",
  },
  {
    quote:
      "Pesan tumpeng untuk syukuran kantor, hasilnya cantik dan enak. Pelayanannya cepat dan ramah.",
    name: "Agus P.",
    role: "Pelanggan Setia",
  },
];

/** Logo/nama mitra (placeholder) untuk section kepercayaan. */
export const partners: string[] = [
  "PT Sejahtera",
  "Komunitas Ibu Hebat",
  "Kantor Kreatif",
  "Sekolah Ceria",
  "Event Organizer Mega",
];

/**
 * Bangun tautan WhatsApp dengan pesan terisi otomatis.
 * @param message Pesan default yang akan muncul di kolom chat WhatsApp.
 */
export function waLink(message?: string): string {
  const base = `https://wa.me/${contact.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/** URL embed Google Maps tanpa perlu API key (berdasarkan alamat kantor). */
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  contact.address
)}&output=embed`;
