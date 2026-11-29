import { ArrowRight, CalendarDays, MapPin, PackageCheck, Truck } from "lucide-react";
import Link from "next/link";

const corridors = [
  {
    title: "Strefa Bazowa",
    schedule: "Codziennie — dojazd 0 zł",
    places: "Pyrzyce, Stargard, Przelewice, Lipiany, Dolice, Kobylanka",
    detail: "Wyjazdy na bieżąco przy każdej standardowej naprawie.",
    icon: MapPin,
    accent: "amber",
  },
  {
    title: "Korytarz Północny S3 / S10",
    schedule: "Poniedziałek / Czwartek",
    places: "Szczecin, Gryfino, Goleniów",
    detail: "Dojazd 0 zł przy zleceniach trasowych lub obsłudze B2B.",
    icon: CalendarDays,
    accent: "emerald",
  },
  {
    title: "Korytarz Lubuski & Południowy S3 / DK26",
    schedule: "Wtorek / Piątek",
    places: "Gorzów Wielkopolski, Barlinek, Myślibórz, Strzelce Krajeńskie, Drezdenko, Dębno, Chojna",
    detail: "Regularne trasy w północnym Lubuskiem — bez konieczności wysyłki sprzętu.",
    icon: Truck,
    accent: "amber",
  },
  {
    title: "Korytarz Wschodni DK20 / DW151",
    schedule: "Środa",
    places: "Choszczno, Recz, Suchań, Ińsko, Drawno, Drawsko Pomorskie",
    detail: "Możliwe zlecenia łączone w kierunku Wałcza, Czarnkowa i Trzcianki.",
    icon: MapPin,
    accent: "emerald",
  },
];

export default function RoutingDays() {
  return (
    <section id="zasieg" className="scroll-mt-24 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-4xl text-center">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">
            Routing Days • bez dopłat za daleki dojazd
          </span>
          <h2 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl">
            Obsługujemy woj. zachodniopomorskie{"\u00a0i\u00a0"}lubuskie (do 100 km) oraz całą Polskę wysyłkowo
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-400">
            Planujemy mobilne wizyty według stałych korytarzy trasowych. Dzięki łączeniu zleceń możemy docierać dalej bez
            niepotrzebnych kosztów dojazdu.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {corridors.map(({ title, schedule, places, detail, icon: Icon, accent }) => (
            <article key={title} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                    accent === "emerald"
                      ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-400"
                      : "border-amber-400/25 bg-amber-400/10 text-amber-400"
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">{title}</h3>
                  <p className="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-400">{schedule}</p>
                </div>
              </div>
              <p className="mt-4 text-sm font-medium leading-relaxed text-neutral-200">{places}</p>
              <p className="mt-2 text-xs leading-relaxed text-neutral-400">{detail}</p>
            </article>
          ))}
        </div>

        <aside className="mt-4 flex flex-col gap-4 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.07] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <PackageCheck size={22} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
            <div>
              <h3 className="text-base font-extrabold text-white">Cała Polska 24/7 — naprawy wysyłkowe</h3>
              <p className="mt-2 max-w-4xl text-xs leading-relaxed text-neutral-300 sm:text-sm">
                Trudniejsze naprawy płyt głównych BGA, zalania, złącza HDMI w konsolach PS5/Xbox oraz zlecenia spoza dni
                trasowych realizujemy wysyłkowo z całej Polski. Typowy czas realizacji po dostarczeniu sprzętu to 24–48h.
              </p>
            </div>
          </div>
          <Link
            href="/#wysylka"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-400/30 px-4 py-3 text-xs font-bold text-emerald-300 transition-colors hover:bg-emerald-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            aria-label="Przejdź do instrukcji wysyłki"
          >
            Instrukcja wysyłki <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </section>
  );
}
