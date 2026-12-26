import React from 'react';

export const pillClass =
  'inline-block rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400';

/** Aufklappbarer „Mehr erfahren“-Bereich, funktioniert ohne JavaScript. */
export default function MoreInfo({ children }: { children: React.ReactNode }) {
  return (
    <details>
      <summary className={`${pillClass} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
        Mehr erfahren
      </summary>
      <p className="mt-4 text-slate-300 leading-7">{children}</p>
    </details>
  );
}
