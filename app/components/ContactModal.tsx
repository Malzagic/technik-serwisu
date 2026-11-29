"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Building2, User, Send, CheckCircle2, Shield, Loader2, Sparkles } from "lucide-react";
import ModalPortal from "./ModalPortal";
import QuickContact from "./QuickContact";

export default function ContactModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [clientType, setClientType] = useState<"b2c" | "b2b">("b2c");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    phone: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          clientType,
        }),
      });

      if (res.ok) {
        setIsSubmitted(true);
      } else {
        alert("Wystąpił błąd podczas wysyłania. Spróbuj ponownie lub zadzwoń bezpośrednio.");
      }
    } catch (err) {
      console.error(err);
      alert("Błąd połączenia. Spróbuj ponownie później.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({ name: "", companyName: "", phone: "", email: "", message: "" });
    onClose();
  };

  return (
    <ModalPortal>
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-4">
          {/* Backdrop z głębokim rozmyciem */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Szklany kontener VisionOS */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="relative z-10 max-h-[90vh] w-full max-w-[700px] overflow-y-auto rounded-3xl border border-white/15 bg-[#0F1211] p-5 shadow-2xl sm:p-7"
          >
            {/* Ambient glow z góry */}
            <div className="pointer-events-none absolute -top-px left-12 right-12 h-px bg-gradient-to-r from-transparent via-[#ffb800]/50 to-transparent" />

            {/* Przycisk zamknięcia */}
            <button
              onClick={onClose}
              className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/5 bg-white/[0.04] text-neutral-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Zamknij okno"
            >
              <X size={18} />
            </button>

            {isSubmitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#ffb800]/10 border border-[#ffb800]/30 flex items-center justify-center text-[#ffb800]">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight">Dziękujemy za zgłoszenie!</h3>
                <p className="text-neutral-400 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                  Skontaktujemy się z Tobą najszybciej jak to możliwe, aby potwierdzić wycenę i ustalić termin
                  realizacji.
                </p>
                <div className="pt-2">
                  <button
                    onClick={handleReset}
                    className="min-h-11 rounded-xl bg-[#ffb800] px-6 py-2.5 font-extrabold text-black shadow-[0_0_20px_rgba(255,184,0,0.3)] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer text-xs uppercase tracking-wider"
                  >
                    Zamknij okno
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="pr-8 mb-5">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ffb800]/10 border border-[#ffb800]/25 text-[#ffb800] text-[10px] font-mono uppercase tracking-wider mb-2">
                    <Sparkles size={11} />
                    <span>Infolinia & Wycena Live</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    Szybki Kontakt <span className="text-[#ffb800]">&</span> Zgłoszenie
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">
                    Wybierz preferowaną formę kontaktu lub prześlij parametry usterki.
                  </p>
                </div>

                <div className="mb-4">
                  <QuickContact compact />
                </div>

                {/* Rozdzielacz */}
                <div className="relative flex py-1 items-center mb-5">
                  <div className="flex-grow border-t border-white/10"></div>
                  <span className="flex-shrink mx-3 text-[10px] uppercase tracking-widest text-neutral-500 font-mono">
                    lub formularz zgłoszeniowy
                  </span>
                  <div className="flex-grow border-t border-white/10"></div>
                </div>

                {/* Przełącznik profilu klienta z animowanym layoutId */}
                <div className="relative mb-4 flex rounded-xl border border-white/10 bg-black/40 p-1">
                  <button
                    type="button"
                    onClick={() => setClientType("b2c")}
                    className={`relative z-10 flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      clientType === "b2c" ? "text-black" : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {clientType === "b2c" && (
                      <motion.div
                        layoutId="clientTypeGlow"
                        className="absolute inset-0 bg-[#ffb800] rounded-lg shadow-[0_0_15px_rgba(255,184,0,0.4)]"
                        transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <User size={14} /> Osoba Prywatna
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setClientType("b2b")}
                    className={`relative z-10 flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      clientType === "b2b" ? "text-black" : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {clientType === "b2b" && (
                      <motion.div
                        layoutId="clientTypeGlow"
                        className="absolute inset-0 bg-[#ffb800] rounded-lg shadow-[0_0_15px_rgba(255,184,0,0.4)]"
                        transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <Building2 size={14} /> Firma / B2B
                    </span>
                  </button>
                </div>

                {/* Formularz */}
                <form onSubmit={handleSubmit} className="space-y-3">
                  {clientType === "b2b" && (
                    <div>
                      <label htmlFor="contact-company" className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                        Nazwa Firmy / NIP
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        required
                        placeholder="np. Przedsiębiorstwo Sp. z o.o. / 854..."
                        value={formData.companyName}
                        onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                        className="min-h-11 w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-xs text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-[#ffb800]/60 focus:ring-1 focus:ring-[#ffb800]/50"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="contact-name" className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                        Imię i Nazwisko
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Jan Kowalski"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        autoComplete="name"
                        className="min-h-11 w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-xs text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-[#ffb800]/60 focus:ring-1 focus:ring-[#ffb800]/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                        Telefon kontaktowy
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="+48 ___ ___ ___"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        autoComplete="tel"
                        className="min-h-11 w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-xs text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-[#ffb800]/60 focus:ring-1 focus:ring-[#ffb800]/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                      Adres E-mail
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="kontakt@twojadomena.pl"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      autoComplete="email"
                      className="min-h-11 w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-xs text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-[#ffb800]/60 focus:ring-1 focus:ring-[#ffb800]/50"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                      Opis usterki / Zakres obsługi
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      placeholder={
                        clientType === "b2b"
                          ? "np. Audyt sieci LAN/WiFi, administracja 8 stanowiskami PC, konserwacja..."
                          : "np. Wymiana baterii iPhone 13, mikrolutowanie BGA, czyszczenie układu..."
                      }
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="min-h-20 w-full resize-y rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-xs text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-[#ffb800]/60 focus:ring-1 focus:ring-[#ffb800]/50"
                    />
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-neutral-400 pt-1">
                    <Shield size={13} className="text-[#ffb800] shrink-0" />
                    <span>
                      {clientType === "b2b"
                        ? "Wystawiamy faktury (zwolnienie z VAT). Pełna poufność danych firmowych (NDA/RODO)."
                        : "Gwarantujemy 100% bezpieczeństwa danych na przekazywanym nośniku."}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`mt-2 flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-extrabold uppercase tracking-wider shadow-[0_0_20px_rgba(255,184,0,0.3)] transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                      clientType === "b2b"
                        ? "bg-[#ffb800] text-black hover:bg-white focus-visible:ring-white"
                        : "bg-emerald-400 text-[#0B0D0C] hover:bg-emerald-300 focus-visible:ring-emerald-300"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin" /> Wysyłanie zgłoszenia...
                      </>
                    ) : (
                      <>
                        <Send size={15} /> Wyślij Zgłoszenie
                      </>
                    )}
                  </button>
                </form>

                <p className="text-[11px] text-neutral-400 mt-4 text-center">
                  Preferujesz naprawę wysyłkową? Sprawdź instrukcję w sekcji{" "}
                  <Link
                    href="/#wysylka"
                    onClick={onClose}
                    className="inline-flex min-h-11 items-center text-[#ffb800] underline underline-offset-2 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    Paczkomat InPost
                  </Link>
                  .
                </p>
              </>
            )}
          </motion.div>
          </div>
        )}
      </AnimatePresence>
    </ModalPortal>
  );
}
