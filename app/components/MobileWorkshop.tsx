import { BatteryCharging, Microscope, ShieldCheck, ThermometerSun, Truck, Zap } from "lucide-react";

const pillars = [
  {
    icon: Microscope,
    title: "Stanowisko serwisowe ESD",
    text: "Stabilny stół warsztatowy z ochroną antystatyczną ESD, mikroskopem i oświetleniem bezcieniowym do bezpiecznej pracy nad elektroniką.",
  },
  {
    icon: BatteryCharging,
    title: "Niezależne zasilanie 230V (LiFePO4 + Victron)",
    text: "Własny bank energii zasila stacje BGA/Hot-Air, separatory i programatory w dowolnym miejscu — bez podpinania się do prądu klienta.",
  },
  {
    icon: ThermometerSun,
    title: "Całoroczna gotowość (ogrzewanie postojowe)",
    text: "Kontrolowana temperatura zabudowy przez cały rok, niezbędna do prawidłowego wiązania klejów i uszczelek w smartfonach oraz tabletach.",
  },
  {
    icon: ShieldCheck,
    title: "100% transparentności i wygody",
    text: "Większość napraw modułowych — ekrany i baterie iPhone Diagnosable, Androida oraz matryce i baterie laptopów — wykonujemy na miejscu, bez rozstawania się ze sprzętem na kilka dni.",
  },
];

export default function MobileWorkshop() {
  return (
    <section
      id="mobilny-warsztat"
      className="scroll-mt-24 border-y border-white/[0.07] bg-[#101211] px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 max-w-3xl">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">
            <Truck size={14} aria-hidden="true" />
            WARSZTAT NA KÓŁKACH • SERWIS POD TWOIMI DRZWIAMI
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Mobilny Warsztat Technik-Serwisu (Nissan NV200)
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
            To nie jest zwykły dojazd „z walizką”. Przyjeżdżamy w pełni autonomicznym, ogrzewanym busie serwisowym
            Nissan NV200, przygotowanym do pracy w standardzie laboratoryjnym bezpośrednio pod Twoim domem lub biurem.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <Icon size={20} className="mb-4 text-emerald-400" aria-hidden="true" />
                <h3 className="text-sm font-bold text-white">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-400">{text}</p>
              </article>
            ))}
          </div>

          <div className="relative min-h-[330px] overflow-hidden rounded-[26px] border border-amber-400/20 bg-[radial-gradient(circle_at_50%_35%,rgba(245,158,11,0.12),transparent_48%),linear-gradient(145deg,#191c1a,#0b0d0c)] p-5 sm:p-7">
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] [background-size:28px_28px]" />
            <div className="relative flex h-full min-h-[280px] flex-col justify-between">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-amber-400">
                    Galeria warsztatu
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-white">Zabudowa Nissan NV200</h3>
                </div>
                <Zap size={18} className="text-amber-400" aria-hidden="true" />
              </div>

              <div className="mx-auto w-full max-w-[410px] rounded-[30px] border border-white/20 bg-[#222925]/90 p-3 shadow-[0_24px_70px_rgba(0,0,0,.5)]">
                <div className="flex h-[145px] items-center justify-center gap-3 rounded-[22px] border border-dashed border-emerald-400/30 bg-black/25 px-4">
                  <div className="flex h-20 w-24 flex-col items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/[0.06] text-center">
                    <Microscope size={22} className="text-emerald-400" aria-hidden="true" />
                    <span className="mt-1 text-[8px] uppercase tracking-wider text-neutral-300">ESD + mikroskop</span>
                  </div>
                  <div className="flex h-20 w-24 flex-col items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/[0.06] text-center">
                    <BatteryCharging size={22} className="text-amber-400" aria-hidden="true" />
                    <span className="mt-1 text-[8px] uppercase tracking-wider text-neutral-300">Zasilanie 230V</span>
                  </div>
                </div>
                <div className="mx-auto mt-3 flex w-3/4 items-center justify-center gap-2 rounded-full border border-white/10 bg-black/40 py-2 text-[9px] font-mono uppercase tracking-wider text-neutral-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Schemat stanowiska serwisowego
                </div>
              </div>

              <p className="text-center text-[11px] leading-relaxed text-neutral-400">
                Autonomiczna zabudowa serwisowa • Ochrona ESD, zasilanie 230V (LiFePO4) i ogrzewanie postojowe
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
