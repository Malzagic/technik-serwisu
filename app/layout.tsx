// app/layout.tsx
import type { Metadata } from "next";
import { GeoProvider } from "@/app/context/GeoContext";
import { Inter } from "next/font/google";
import { MotionConfig } from "framer-motion";
import Script from "next/script";
import "./globals.css";
import Footer from "./components/Footer";
import MobileBottomNav from "./components/MobileBottomNav";
import Navbar from "./components/Navbar";
import { AudienceProvider } from "./context/AudienceContext";

const inter = Inter({ subsets: ["latin", "latin-ext"], display: "swap", preload: true, variable: "--font-inter" });
const GOOGLE_ANALYTICS_ID = process.env.NEXT_PUBLIC_GA_ID || "G-M6HGD2NL8J";
const GA_SCRIPT_SRC = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.technik-serwisu.pl"),
  title: "Mobilny Serwis Telefonów i IT | Zachodniopomorskie i Lubuskie",
  description:
    "Mobilny serwis telefonów, laptopów i konsol z dojazdem oraz wsparcie IT dla firm w Zachodniopomorskiem i Lubuskiem. Stargard, Szczecin, Gorzów i okolice.",
  keywords: [
    "outsourcing IT Stargard",
    "tworzenie stron internetowych Stargard",
    "strony www Szczecin",
    "informatyk Pyrzyce",
    "naprawa komputerów Pyrzyce",
    "mobilny serwis telefonów z dojazdem zachodniopomorskie",
    "serwis laptopów lubuskie",
    "serwis konsol Szczecin Stargard",
    "wsparcie IT dla firm lubuskie",
    "serwis smartfonów Gorzów Wielkopolski",
    "wymiana ekranu szybki telefon",
    "mobilny informatyk Szczecin",
    "serwis komputerowy Stargard",
    "budowa sieci komputerowych Stargard",
    "mikrolutowanie BGA Szczecin",
    "naprawa telefonów Barlinek Choszczno Myślibórz",
  ],
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Przemysław Młoczkowski" }],
  openGraph: {
    title: "Mobilny Serwis Telefonów, Laptopów i Konsol | Technik-Serwisu",
    description:
      "Mobilny serwis z dojazdem do 100 km i wsparcie IT dla firm w województwach zachodniopomorskim i lubuskim. Obsługujemy m.in. Stargard, Szczecin i Gorzów Wielkopolski.",
    url: "https://www.technik-serwisu.pl",
    siteName: "Technik Serwisu",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    name: "Technik-Serwisu — Mobilny Serwis i Wsparcie IT",
    description:
      "Wsparcie IT dla firm oraz mobilny serwis telefonów, laptopów i konsol z dojazdem do 100 km w województwach zachodniopomorskim i lubuskim. Naprawy wysyłkowe w całej Polsce.",
    image: "https://www.technik-serwisu.pl/brand-page.png",
    telephone: "+48509820956",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Stargard",
      addressRegion: "Zachodniopomorskie",
      addressCountry: "PL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 53.3369,
      longitude: 15.0386,
    },
    knowsAbout: [
      "Outsourcing IT i obsługa firm",
      "Tworzenie nowoczesnych stron internetowych i aplikacji",
      "Projektowanie i budowa sieci LAN/Wi-Fi",
      "Microsoft 365 i outsourcing IT",
      "Mobilny serwis komputerowy i pogotowie IT",
      "Naprawa telefonów i smartfonów z dojazdem",
      "Wymiana ekranów i baterii iPhone Diagnosable",
      "Serwis laptopów i wymiana matryc",
      "Serwis konsol PS5 i Xbox",
      "Mikrolutowanie BGA i naprawa płyty głównej",
      "Administracja sieciami i serwerami",
      "Migracje danych i stanowisk pracy",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Usługi IT i serwis sprzętu",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Wsparcie IT dla firm",
            description: "Sieci LAN/Wi-Fi, Microsoft 365, outsourcing IT, help desk i administracja.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mobilny serwis telefonów, laptopów i konsol",
            description:
              "Wymiana ekranów i baterii iPhone Diagnosable, serwis laptopów, konsol PS5/Xbox oraz mikrolutowanie BGA.",
          },
        },
      ],
    },
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Województwo zachodniopomorskie",
      },
      { "@type": "AdministrativeArea", name: "Województwo lubuskie" },
      { "@type": "Country", name: "Polska", description: "Naprawy wysyłkowe Paczkomatem InPost STS13M" },
      { "@type": "City", name: "Stargard" },
      { "@type": "City", name: "Szczecin" },
      { "@type": "City", name: "Gorzów Wielkopolski" },
      { "@type": "City", name: "Pyrzyce" },
      { "@type": "City", name: "Barlinek" },
      { "@type": "City", name: "Myślibórz" },
      { "@type": "City", name: "Choszczno" },
      { "@type": "City", name: "Gryfino" },
      { "@type": "City", name: "Goleniów" },
      { "@type": "City", name: "Strzelce Krajeńskie" },
      { "@type": "City", name: "Dębno" },
      { "@type": "City", name: "Drawsko Pomorskie" },
      { "@type": "City", name: "Wałcz" },
      { "@type": "City", name: "Lipiany" },
      { "@type": "City", name: "Kozielice" },
      { "@type": "City", name: "Banie" },
      { "@type": "City", name: "Pełczyce" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "20:00",
    },
  };

  return (
    <html lang="pl" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className={inter.variable}>
        <MotionConfig reducedMotion="user">
          <AudienceProvider>
            <Navbar />
            <MobileBottomNav />
            <GeoProvider>
              {children}
              <Footer />
            </GeoProvider>
          </AudienceProvider>
        </MotionConfig>

        {/* Google Analytics Script */}
        <Script src={GA_SCRIPT_SRC} strategy="lazyOnload" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ANALYTICS_ID}');
          `}
        </Script>

        {/* Structured Data Insertion */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
