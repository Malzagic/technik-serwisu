import { ShieldCheck } from "lucide-react";

export default function DataSafetyNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      className={`flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
      aria-label="Gwarancja bezpieczeństwa danych"
    >
      <ShieldCheck size={22} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
      <div>
        <p className="text-sm font-extrabold leading-snug text-emerald-300 sm:text-base">
          NIE KASUJEMY DANYCH PRZY ŻADNEJ NAPRAWIE SPRZĘTOWEJ
        </p>
        <p className="mt-2 text-xs leading-relaxed text-neutral-300 sm:text-sm">
          Wymiana ekranu, baterii, złącza ładowania czy matrycy w laptopie nie wymaga formatowania urządzenia — 100%
          Twoich zdjęć, aplikacji i dokumentów pozostaje nienaruszone.
        </p>
      </div>
    </aside>
  );
}
