import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import ScrollReveal from "@/components/ScrollReveal";
import { site, contact } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "katering Surabaya",
    "katering harian Surabaya",
    "masakan rumahan Surabaya",
    "nasi box Surabaya",
    "prasmanan Surabaya",
    "tumpeng Surabaya",
    "katering",
    "katering harian",
    "masakan rumahan",
    "nasi box",
    "prasmanan",
    "tumpeng",
    "Surabaya",
    site.name,
  ],
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: "/logo.png",
        width: 55,
        height: 55,
        alt: `${site.name} logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    image: `${site.url}/logo.png`,
    description: site.description,
    url: site.url,
    telephone: `+${contact.whatsapp.replace(/^62/, "")}`,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.split(",")[0],
      addressLocality: "Surabaya",
      addressRegion: "Jawa Timur",
      postalCode: "60000",
      addressCountry: "ID",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "20:00",
      description: contact.hours,
    },
    sameAs: [contact.whatsapp ? `https://wa.me/${contact.whatsapp}` : null].filter(Boolean),
  };

  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${playfair.variable} h-full`}
    >
      <head>
        <Script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          strategy="afterInteractive"
        />
         <link rel="apple-touch-icon" href="/logo.png" />
      </head>
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFab />
        <ScrollReveal />
      </body>
    </html>
  );
}
