"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, PackageCheck } from "lucide-react";
import ContactModal from "./ContactModal";

const routeCities = [
  { name: "Stargard", region: "west" },
  { name: "Szczecin", region: "west" },
  { name: "Pyrzyce", region: "west" },
  { name: "Goleniów", region: "west" },
  { name: "Choszczno", region: "west" },
  { name: "Barlinek", region: "west" },
  { name: "Gorzów Wielkopolski", region: "lubuskie" },
  { name: "Strzelce Krajeńskie", region: "lubuskie" },
  { name: "Drezdenko", region: "lubuskie" },
  { name: "Kostrzyn nad Odrą", region: "lubuskie" },
] as const;

const westPomeranianCities = [
  "Stargard",
  "Szczecin",
  "Pyrzyce",
  "Przelewice",
  "Gryfino",
  "Goleniów",
  "Choszczno",
  "Barlinek",
  "Lipiany",
  "Dolice",
  "Kobylanka",
  "Recz",
  "Suchań",
  "Ińsko",
  "Drawno",
  "Drawsko Pomorskie",
  "Myślibórz",
  "Dębno",
  "Chojna",
];

const lubuszCities = ["Gorzów Wielkopolski", "Strzelce Krajeńskie", "Drezdenko", "Kostrzyn nad Odrą"];

function CityList({ cities, tone }: { cities: string[]; tone: "amber" | "emerald" }) {
  const toneClass =
    tone === "amber"
      ? "border-amber-400/20 bg-amber-400/[0.06] text-amber-200"
      : "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-200";

  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {cities.map(city => (
        <span key={city} className={`rounded-full border px-2.5 py-1 text-[11px] leading-4 ${toneClass}`}>
          {city}
        </span>
      ))}
    </div>
  );
}

export default function RegionalRouteBar() {
  const [isPinnedOpen, setIsPinnedOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const isOpen = isPinnedOpen || isHovered;

  return (
    <>
      <section aria-label="Zasięg mobilnego serwisu" className="border-b border-white/[0.07] bg-[#1c1c1c]">
        <div
          className="group mx-auto max-w-7xl px-4 sm:px-6"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <button
            type="button"
            aria-label={isOpen ? "Zwiń listę obsługiwanych lokalizacji" : "Pokaż wszystkie obsługiwane lokalizacje"}
            aria-expanded={isOpen}
            aria-controls="regional-route-panel"
            onClick={() => setIsPinnedOpen(open => !open)}
            className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2 py-3 text-left md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-5 md:gap-y-0"
          >
            <span className="inline-flex min-w-0 items-center gap-2 whitespace-nowrap text-[9px] font-bold uppercase tracking-wide text-amber-400 sm:text-[10px]">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-amber-400 motion-reduce:animate-none" />
              Dwa województwa • dojazd do 100 km
            </span>

            <span className="inline-flex items-center justify-end gap-1 whitespace-nowrap text-[10px] font-semibold text-neutral-300 transition-colors hover:text-white md:col-start-3 md:row-start-1 sm:text-xs">
              {isOpen ? "Zwiń" : "Wszystkie lokalizacje"}
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
              />
            </span>

            <span
              aria-hidden="true"
              className="col-span-2 min-w-0 overflow-hidden md:col-span-1 md:col-start-2 md:row-start-1"
            >
              <span className="flex w-max animate-route-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
                {[0, 1].map(copy => (
                  <span key={copy} className="flex shrink-0 items-center gap-4 pr-5">
                    {routeCities.map(({ name, region }) => (
                      <span key={`${copy}-${name}`} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            region === "west" ? "bg-amber-400" : "bg-emerald-400"
                          }`}
                        />
                        <span className="text-xs font-medium text-neutral-300">{name}</span>
                      </span>
                    ))}
                  </span>
                ))}
              </span>
            </span>
          </button>

          <div
            id="regional-route-panel"
            aria-hidden={!isOpen}
            inert={!isOpen}
            className={`max-h-0 overflow-hidden border-b border-white/10 bg-[#111413] opacity-0 shadow-2xl transition-all duration-300 motion-reduce:transition-none ${
              isOpen ? "max-h-[1200px] opacity-100" : ""
            }`}
          >
            <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3 sm:p-5">
              <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                  Woj. zachodniopomorskie
                </h2>
                <CityList cities={westPomeranianCities} tone="amber" />
                <p className="mt-3 text-xs leading-relaxed text-neutral-400">Baza + korytarze S3, S10, DK20</p>
              </article>

              <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">Woj. lubuskie</h2>
                <CityList cities={lubuszCities} tone="emerald" />
                <p className="mt-3 text-xs leading-relaxed text-neutral-400">Korytarz Południowy S3 / DK26</p>
              </article>

              <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                <div className="flex items-center gap-2 text-amber-400">
                  <PackageCheck size={16} aria-hidden="true" />
                  <h2 className="text-xs font-extrabold uppercase tracking-wider">Cała Polska • wysyłka 24/7</h2>
                </div>
                <p className="mt-3 text-sm font-bold text-white">Paczkomat InPost STS13M</p>
                <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                  Naprawy BGA, konsol PS5/Xbox i zlecenia spoza dni trasowych realizujemy wysyłkowo, zwykle w 24–48 h.
                </p>
                <button
                  type="button"
                  onClick={() => setIsContactModalOpen(true)}
                  className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-2.5 text-xs font-bold text-[#0B0D0C] transition-colors hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                >
                  Sprawdź termin w Twoim mieście
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </article>
            </div>
          </div>
        </div>
      </section>
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </>
  );
}
