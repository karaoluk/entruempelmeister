"use client";

import { useState } from "react";
import { KundeConsent } from "./ConsentFields";

// Nur Leistungen, die auch auf der Website stehen.
const services = [
  "Entrümpelung",
  "Haushaltsauflösung",
  "Entsorgung",
  "Reinigung",
  "Gartenarbeit",
  "Renovierung",
  "Sonstiges",
];

// Bei diesen Leistungen fallen Gegenstände an, über deren Verbleib der Kunde entscheiden muss.
const clearingServices = ["Entrümpelung", "Haushaltsauflösung", "Entsorgung"];

const WHATSAPP_NUMBER = "491639603781";
const EMAIL = "Info@bayern-ruempelprofis.de";

type Channel = "whatsapp" | "email";
type Prepared = { channel: Channel; url: string };

/** Baut aus den Formularfeldern den Nachrichtentext. Die Zustimmung steht als Nachweis mit im Text. */
function buildMessage(data: FormData) {
  const get = (key: string) => String(data.get(key) ?? "").trim();
  const gegenstaende = get("gegenstaende");
  return [
    "Anfrage über www.bayern-ruempelprofis.de",
    "",
    `Name: ${get("name")}`,
    `E-Mail: ${get("email")}`,
    get("phone") ? `Telefon: ${get("phone")}` : null,
    `Leistung: ${get("service")}`,
    gegenstaende
      ? `Gegenstände bei Vermittlung: ${gegenstaende === "betrieb" ? "Alles durch den Betrieb" : "Übernahme durch Bayern-Rümpelprofis"}`
      : null,
    "",
    get("message"),
    "",
    `Ich habe die AGB und die Vermittlungsbedingungen für Kunden gelesen und akzeptiere sie (Stand ${get("termsVersion")}).`,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

export default function ContactForm() {
  const [prepared, setPrepared] = useState<Prepared | null>(null);
  const [service, setService] = useState("");

  // Die Website hat keinen Server für Formulare. Die Nachricht wird deshalb in WhatsApp oder im
  // E-Mail-Programm vorbereitet, und der Kunde sendet sie dort selbst ab.
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel: Channel = submitter?.value === "email" ? "email" : "whatsapp";
    const data = new FormData(e.currentTarget);
    const text = encodeURIComponent(buildMessage(data));
    if (channel === "email") {
      const subject = encodeURIComponent(`Anfrage: ${data.get("service")}`);
      const url = `mailto:${EMAIL}?subject=${subject}&body=${text.replace(/%0A/g, "%0D%0A")}`;
      setPrepared({ channel, url });
      window.location.href = url;
    } else {
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
      setPrepared({ channel, url });
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <form onSubmit={handleSubmit} onChange={() => setPrepared(null)} className="flex flex-col gap-5">
      {/* Name + E-Mail */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-xs font-medium uppercase tracking-wider text-zinc-400">
            Vor- und Nachname <span className="text-emerald-400">*</span>
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            type="text"
            required
            placeholder="Max Mustermann"
            className="rounded-xl border border-zinc-700 bg-zinc-800/70 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs font-medium uppercase tracking-wider text-zinc-400">
            E-Mail-Adresse <span className="text-emerald-400">*</span>
          </label>
          <input
            id="email"
            name="email"
            autoComplete="email"
            type="email"
            required
            placeholder="max@beispiel.de"
            className="rounded-xl border border-zinc-700 bg-zinc-800/70 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>
      </div>

      {/* Telefon + Dienstleistung */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-xs font-medium uppercase tracking-wider text-zinc-400">
            Telefonnummer
          </label>
          <input
            id="phone"
            name="phone"
            autoComplete="tel"
            type="tel"
            placeholder="+49 89 ..."
            className="rounded-xl border border-zinc-700 bg-zinc-800/70 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="service" className="text-xs font-medium uppercase tracking-wider text-zinc-400">
            Gewünschte Dienstleistung <span className="text-emerald-400">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="rounded-xl border border-zinc-700 bg-zinc-800/70 px-4 py-3 text-sm text-white outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 appearance-none cursor-pointer"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2371717a'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 1rem center", backgroundSize: "1.25rem" }}
          >
            <option value="" disabled className="text-zinc-500">
              Bitte wählen …
            </option>
            {services.map((s) => (
              <option key={s} value={s} className="bg-zinc-800">
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Nachricht */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-xs font-medium uppercase tracking-wider text-zinc-400">
          Ihre Nachricht <span className="text-emerald-400">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Beschreiben Sie kurz Ihr Anliegen – z. B. Größe der Wohnung, Art der Gegenstände, gewünschter Termin …"
          className="resize-none rounded-xl border border-zinc-700 bg-zinc-800/70 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
        />
      </div>

      <KundeConsent showGegenstaende={clearingServices.includes(service)} />

      {prepared ? (
        <p role="status" className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm leading-6 text-emerald-100">
          <strong>Fast fertig:</strong> Ihre Nachricht ist vorbereitet. Bitte senden Sie sie jetzt{" "}
          {prepared.channel === "email" ? "in Ihrem E-Mail-Programm" : "in WhatsApp"} ab. Erst dann erreicht sie uns.{" "}
          <a
            href={prepared.url}
            target={prepared.channel === "email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            {prepared.channel === "email" ? "E-Mail-Programm erneut öffnen" : "WhatsApp erneut öffnen"}
          </a>
        </p>
      ) : null}

      {/* Datenschutz + Submit */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-zinc-400">
          Ihre Anfrage ist unverbindlich. Informationen zur Verarbeitung Ihrer Daten finden Sie in der{" "}
          <a href="/datenschutz" className="text-emerald-400 hover:underline">
            Datenschutzerklärung
          </a>
          .
        </p>
        <div className="flex flex-col gap-3 sm:shrink-0 sm:flex-row">
          <button
            type="submit"
            value="whatsapp"
            className="cursor-pointer rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Per WhatsApp senden
          </button>
          <button
            type="submit"
            value="email"
            className="cursor-pointer rounded-xl border border-slate-600 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-emerald-400 hover:text-emerald-300"
          >
            Per E-Mail senden
          </button>
        </div>
      </div>
    </form>
  );
}
