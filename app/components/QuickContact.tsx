import { Mail, MessageCircle, MessageSquareText, Phone } from "lucide-react";

const PHONE = "+48509820956";
const WHATSAPP_MESSAGE = "Dzień dobry, chciałbym zapytać o wycenę i termin dojazdu w sprawie: ";
const WHATSAPP_URL = `https://wa.me/48509820956?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export default function QuickContact({ compact = false }: { compact?: boolean }) {
  const whatsappClassName = compact
    ? "inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-emerald-400 px-5 py-3 text-center text-xs font-semibold text-[#0B0D0C] transition-colors hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 sm:text-sm"
    : "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-center text-xs font-bold text-[#0B0D0C] transition-colors hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300";
  const phoneClassName = compact
    ? "inline-flex min-h-[46px] w-full items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-xl border border-amber-500/40 px-4 py-2.5 text-xs font-semibold tracking-tight text-amber-400 transition-colors hover:bg-amber-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
    : "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-amber-400/35 bg-transparent px-4 py-3 text-center text-xs font-bold text-amber-300 transition-colors hover:bg-amber-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400";
  const smsClassName = compact
    ? "inline-flex min-h-[46px] w-full items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold tracking-tight text-white transition-colors hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    : "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-transparent px-4 py-3 text-center text-xs font-bold text-neutral-200 transition-colors hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";
  const iconClassName = compact ? "h-5 w-5 shrink-0" : "h-4 w-4 shrink-0";

  return (
    <div className={compact ? "flex flex-col" : "grid gap-2 sm:grid-cols-3"}>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Otwórz WhatsApp i wyślij zdjęcie usterki"
        className={whatsappClassName}
      >
        <MessageCircle size={compact ? 20 : 16} className={iconClassName} aria-hidden="true" />
        WhatsApp — wyślij zdjęcie usterki
      </a>
      <div className={compact ? "mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3" : "contents"}>
        <a
          href={`tel:${PHONE}`}
          aria-label="Zadzwoń pod numer +48 509 820 956"
          className={phoneClassName}
        >
          <Phone size={16} className="h-4 w-4 shrink-0" aria-hidden="true" />
          Zadzwoń: 509 820 956
        </a>
        <a
          href={`sms:${PHONE}?body=${encodeURIComponent("Dzień dobry, proszę o wycenę i termin dojazdu. Usterka: ")}`}
          aria-label="Wyślij SMS z opisem usterki"
          className={smsClassName}
        >
          <MessageSquareText size={16} className="h-4 w-4 shrink-0" aria-hidden="true" />
          Wyślij SMS
        </a>
        {compact && (
          <a
            href="mailto:kontakt@technik-serwisu.pl"
            aria-label="Napisz e-mail do Technik-Serwisu"
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold tracking-tight text-white transition-colors hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Mail size={16} className="h-4 w-4 shrink-0" aria-hidden="true" />
            Napisz E-mail
          </a>
        )}
      </div>
    </div>
  );
}
