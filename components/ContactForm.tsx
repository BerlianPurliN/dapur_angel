"use client";

import { useState } from "react";
import { ButtonAnchor } from "@/components/Button";
import { WhatsAppIcon } from "@/components/icons";
import { waLink, services } from "@/lib/site";

const inputClasses =
  "w-full rounded-xl border border-black/10 bg-cream px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

/**
 * Formulir kontak yang menyusun pesan dan membukanya langsung di WhatsApp
 * (tanpa backend). Sesuai PRD: Nama, Email, Subjek, Pesan.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(services[0].title);
  const [message, setMessage] = useState("");

  const composed = [
    "Halo Dapur Angel, saya ingin bertanya.",
    "",
    `Nama: ${name || "-"}`,
    `Email: ${email || "-"}`,
    `Subjek: ${subject}`,
    "",
    "Pesan:",
    message || "-",
  ].join("\n");

  const ready = name.trim() !== "" && message.trim() !== "";

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => e.preventDefault()}
      aria-label="Formulir kontak"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
            Nama <span className="text-brand">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama lengkap Anda"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@contoh.com"
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-ink">
          Subjek
        </label>
        <select
          id="subject"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className={inputClasses}
        >
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Pertanyaan Umum">Pertanyaan Umum</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
          Pesan <span className="text-brand">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ceritakan kebutuhan acara, jumlah porsi, tanggal, dan anggaran Anda…"
          className={`${inputClasses} resize-y`}
        />
      </div>

      <ButtonAnchor
        href={ready ? waLink(composed) : undefined}
        target="_blank"
        rel="noopener noreferrer"
        size="lg"
        className={`w-full sm:w-auto ${ready ? "" : "pointer-events-none opacity-60"}`}
        aria-disabled={!ready}
      >
        <WhatsAppIcon className="h-5 w-5" />
        Kirim via WhatsApp
      </ButtonAnchor>

      <p className="text-xs text-muted">
        Pesan akan terbuka di WhatsApp dengan data yang sudah terisi. Kolom
        bertanda <span className="text-brand">*</span> wajib diisi.
      </p>
    </form>
  );
}
