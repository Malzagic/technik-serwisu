"use client";

import {
  ArrowUpRight,
  BatteryCharging,
  Building2,
  Camera,
  Cpu,
  Gamepad2,
  Laptop,
  PlugZap,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import ContactModal from "./ContactModal";

const services = [
  {
    icon: Smartphone,
    title: "Wymiana ekranu (iPhone / Android)",
    description:
      "Zbita szybka, rozlany OLED/LCD lub brak dotyku. iPhone 12+ konfigurujemy w Asystencie naprawy iOS z częściami Diagnosable.",
    query: "Wymiana ekranu",
  },
  {
    icon: BatteryCharging,
    title: "Wymiana baterii",
    description:
      "Bateria szybko się rozładowuje, puchnie lub wyświetla komunikat serwisowy? W wielu modelach wymienimy ją w busie w 45–60 min.",
    query: "Bateria",
  },
  {
    icon: PlugZap,
    title: "Złącze ładowania, mikrofon i głośnik",
    description:
      "Ładowanie przerywa, a rozmówca Cię nie słyszy? Czyścimy lub wymieniamy złącze, mikrofon albo głośnik.",
    query: "Złącze i audio",
  },
  {
    icon: Camera,
    title: "Zbite plecy, aparat i przyciski",
    description:
      "Pęknięta obudowa, rozmazane zdjęcia lub niesprawne przyciski? Diagnozujemy i wymieniamy uszkodzone moduły.",
    query: "Obudowa i aparat",
  },
  {
    icon: Laptop,
    title: "Serwis laptopów: matryce, baterie, gniazda",
    description:
      "Wymieniamy matryce, baterie i gniazda USB-C; czyścimy chłodzenie oraz odnawiamy pastę i termopady.",
    category: "Laptopy i Komputery",
  },
  {
    icon: Gamepad2,
    title: "Konsole PS5 / PS4 / Xbox: HDMI i chłodzenie",
    description:
      "Wymieniamy porty HDMI pod mikroskopem, serwisujemy chłodzenie i konserwujemy PS5, PS4 oraz Xbox.",
    category: "Konsole i Akcesoria",
  },
  {
    icon: Cpu,
    title: "Mikrolutowanie BGA, płyty główne i zalania",
    description:
      "Diagnozujemy zalania i układy zasilania, naprawiamy płyty BGA oraz przywracamy dostęp do danych po diagnozie.",
    query: "BGA",
  },
  {
    icon: Building2,
    title: "Obsługa IT i sieci dla firm (B2B)",
    description:
      "Projektujemy sieci LAN/Wi-Fi/RACK, wdrażamy Microsoft 365 i zapewniamy outsourcing IT dla zespołów.",
    category: "Infrastruktura IT & B2B",
    isB2B: true,
  },
];

export default function RepairServicesGrid() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <>
      <section
        aria-labelledby="repair-services-heading"
        className="mt-14 w-full border-t border-white/[0.08] pt-10"
      >
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400">
            Serwis sprzętu • mobilnie lub wysyłkowo
          </span>
          <h2 id="repair-services-heading" className="mt-2 text-2xl font-black text-white sm:text-3xl">
            Co naprawiamy?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-400">
            Wybierz usterkę, sprawdź orientacyjne ceny albo poproś o wycenę i termin dojazdu mobilnym warsztatem NV200.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description, query, category, isB2B }) => (
            <article
              key={title}
              className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111413] p-6 pb-6 transition-colors hover:border-emerald-400/30"
            >
              <Icon size={21} className="mb-4 text-emerald-400" aria-hidden="true" />
              <h3 className="mb-2 break-words text-lg font-bold leading-snug text-white">{title}</h3>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-zinc-400">{description}</p>
              <div className="mt-auto flex flex-col gap-2.5">
                <Link
                  href={
                    category
                      ? `/cennik?category=${encodeURIComponent(category)}`
                      : `/cennik?q=${encodeURIComponent(query ?? "")}`
                  }
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-transparent px-4 py-2.5 text-xs font-semibold text-neutral-200 transition-colors hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm"
                >
                  Sprawdź w cenniku
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                {isB2B && (
                  <Link
                    href="/it-dla-firm"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-neutral-300 transition-colors hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm"
                  >
                    Szczegóły oferty B2B
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => setIsContactModalOpen(true)}
                  aria-label={`Umów dojazd lub wyceń: ${title}`}
                  className={`inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 sm:text-sm ${
                    isB2B
                      ? "bg-amber-400 text-[#0B0D0C] hover:bg-amber-300 focus-visible:ring-amber-300"
                      : "bg-emerald-400 text-[#0B0D0C] hover:bg-emerald-300 focus-visible:ring-emerald-300"
                  }`}
                >
                  Umów dojazd / Wycena
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </>
  );
}
