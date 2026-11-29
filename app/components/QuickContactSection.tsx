import { Clock3 } from "lucide-react";
import QuickContact from "./QuickContact";

export default function QuickContactSection() {
  return (
    <section id="szybki-kontakt" className="scroll-mt-24 border-y border-white/[0.07] bg-[#181818] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 text-center">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">Kontakt bez czekania</span>
          <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">Wyślij zdjęcie usterki i potwierdź termin</h2>
          <p className="mt-3 text-sm text-neutral-400">Zachęcamy do krótkiego opisu modelu urządzenia i objawów.</p>
        </div>
        <QuickContact />
        <p className="mt-5 flex flex-wrap items-center justify-center gap-2 text-center text-xs text-neutral-400">
          <Clock3 size={14} className="text-amber-400" aria-hidden="true" />
          <strong className="text-neutral-200">Pon–Sob: 08:00–20:00</strong>
          <span>• dojazdy mobilne i odbiór sprzętu również po standardowych godzinach pracy</span>
        </p>
      </div>
    </section>
  );
}
