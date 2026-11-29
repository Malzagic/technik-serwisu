// components/Footer.tsx
"use client";

import Link from "next/link";
import { useGeo } from "@/app/context/GeoContext";

export default function Footer() {
  const { userCity, isWithinRange } = useGeo();

  return (
    <footer id="kontakt" className="bg-[#111111] border-t-2 border-[#333333] px-6 pt-12 pb-24 lg:pb-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 text-gray-400">
        {/* Column 1: CONTACT INFO */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-[#ffb800] font-bold mb-4 uppercase tracking-wider">Kontakt</h2>
          <p className="mb-1 font-semibold text-white">Technik-Serwisu</p>
          <p className="mb-2">Stargard, Polska</p>
          <p className="mb-3 text-sm text-gray-400">
            <span className="font-semibold text-white">Pon–Sob: 08:00–20:00</span>
            <br />
            Dojazdy mobilne i odbiór sprzętu również po standardowych godzinach pracy.
          </p>
          <a
            href="tel:+48509820956"
            className="inline-flex min-h-11 items-center font-bold text-white transition-colors hover:text-[#ffb800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            Zadzwoń: +48 509 820 956
          </a>
        </div>

        {/* Column 2: QUICK LINKS & SOCIALS */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-[#ffb800] font-bold mb-4 uppercase tracking-wider">Szybki Kontakt</h2>
          <ul className="space-y-2 w-full flex flex-col items-center md:items-start">
            <li>
              <Link href="/#oferta" className="inline-flex min-h-11 items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                Zakres usług i ścieżki
              </Link>
            </li>
            <li>
              <Link href="/#wysylka" className="inline-flex min-h-11 items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                Naprawa wysyłkowa (Paczkomat)
              </Link>
            </li>
            <li>
              <a
                href="mailto:kontakt@technik-serwisu.pl"
                className="inline-flex min-h-11 items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                Wyślij wiadomość
              </a>
            </li>
            <li className="pt-4 flex gap-4">
              <a
                href="https://www.facebook.com/serwistechnikserwisu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center hover:text-[#ffb800] transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Facebook
              </a>
              <a
                href="https://www.tiktok.com/@technikserwisupm"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center hover:text-[#ffb800] transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                TikTok
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: DYNAMIC SERVICE AREA BASED ON GEOLOCATION */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-[#ffb800] font-bold mb-4 uppercase tracking-wider">Zasięg Działania</h2>
          <p className="text-sm leading-relaxed max-w-[280px]">
            {isWithinRange ? (
              <>
                Serwis mobilny z dojazdem:{" "}
                <strong className="text-white">
                  Obsługujemy miejscowość {userCity} i pobliskie trasy
                </strong>
                .
              </>
            ) : (
              <>
                Serwis mobilny z dojazdem:{" "}
                <strong className="text-white">Stargard oraz trasy w woj. zachodniopomorskim i lubuskim</strong>.
              </>
            )}
          </p>
          <p className="text-sm leading-relaxed max-w-[280px] mt-2 text-gray-500">
            Dla klientów z całej Polski: bezpieczna i szybka naprawa wysyłkowa przez Paczkomat InPost.
          </p>
        </div>
      </div>

      {/* Footer copyright section */}
      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-[#222222] text-center text-sm text-gray-600">
        © 2026 PMDEV Technik Serwisu. Wszystkie prawa zastrzeżone.
      </div>
    </footer>
  );
}
