import React from 'react';

/**
 * Pflicht-Zustimmungen: `KundeConsent` steht im Kontaktformular, `HandwerkerConsent` in der
 * Registrierung der Betriebe (app/handwerker).
 *
 * - Im Kontaktformular stehen Auswahl, Zustimmung und TERMS_VERSION im Text der Nachricht (ContactForm.tsx).
 * - Bei Betrieben prüft der Server die Zustimmung und speichert sie mit Version und Zeitpunkt.
 * - TERMS_VERSION bei jeder Änderung der AGB oder Vermittlungsbedingungen erhöhen.
 */
export const TERMS_VERSION = '2026-12';

const linkClass = 'text-emerald-400 underline hover:text-emerald-300';
const inputClass = 'mt-1 h-5 w-5 shrink-0 accent-emerald-500';
const labelClass = 'flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-200';

function TermsLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={linkClass}>
      {children}
    </a>
  );
}

export function KundeConsent({ showGegenstaende = true }: { showGegenstaende?: boolean }) {
  return (
    <div className="space-y-6">
      <input type="hidden" name="termsVersion" value={TERMS_VERSION} />

      {showGegenstaende ? (
        <fieldset className="space-y-3 rounded-2xl border border-slate-700 p-5">
          <legend className="px-2 text-sm font-semibold text-white">
            Falls wir Ihren Auftrag vermitteln: Wer übernimmt die freigegebenen Gegenstände? *
          </legend>
          <label className={labelClass}>
            <input type="radio" name="gegenstaende" value="bayern-ruempelprofis" required className={inputClass} />
            <span>
              <strong>Übernahme durch Bayern-Rümpelprofis (Regelfall):</strong> Bayern-Rümpelprofis darf auswählen, welche
              Gegenstände es übernimmt, und wird mit der Abholung deren Eigentümer. Den Rest räumt der Handwerksbetrieb.
            </span>
          </label>
          <label className={labelClass}>
            <input type="radio" name="gegenstaende" value="betrieb" required className={inputClass} />
            <span>
              <strong>Alles durch den Betrieb:</strong> Der Handwerksbetrieb übernimmt die gesamte Räumung einschließlich der
              Verwertung.
            </span>
          </label>
          <p className="text-xs leading-5 text-slate-400">
            Bargeld, Schmuck, persönliche Dokumente und andere Wertsachen sind ausgenommen (§ 4 Abs. 5 der
            Vermittlungsbedingungen).
          </p>
        </fieldset>
      ) : null}

      <label className={labelClass}>
        <input type="checkbox" name="kundeTerms" value="accepted" required className={inputClass} />
        <span>
          Ich habe die <TermsLink href="/agb">AGB</TermsLink> und die{' '}
          <TermsLink href="/vermittlungsbedingungen/kunden">Vermittlungsbedingungen für Kunden</TermsLink> gelesen und
          akzeptiere sie. *
        </span>
      </label>
    </div>
  );
}

export function HandwerkerConsent() {
  return (
    <div>
      <input type="hidden" name="termsVersion" value={TERMS_VERSION} />
      <label className={labelClass}>
        <input type="checkbox" name="handwerkerTerms" value="accepted" required className={inputClass} />
        <span>
          Ich habe die{' '}
          <TermsLink href="/vermittlungsbedingungen/handwerker">Vermittlungsbedingungen für Handwerksbetriebe</TermsLink>{' '}
          einschließlich der <strong>Provision von 15 % bis 25 % der Netto-Auftragssumme</strong> gelesen und akzeptiere
          sie. *
        </span>
      </label>
    </div>
  );
}
