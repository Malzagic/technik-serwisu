// app/components/ReviewGate.tsx
"use client";

import React, { useState } from "react";
import { Star, Mail, X, ThumbsUp, MessageSquareWarning } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ModalPortal from "./ModalPortal";

export default function ReviewGate({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState<"choice" | "positive" | "negative">("choice");
  const googleReviewLink = "https://g.page/r/CbvTE5UaDPBwEBM/review";

  const handleClose = () => {
    setStep("choice");
    onClose();
  };

  return (
    <ModalPortal>
      <AnimatePresence>
        {isOpen && (
          <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[60] bg-black/75"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: "-50%", y: "-42%" }}
            animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
            exit={{ opacity: 0, scale: 0.95, x: "-50%", y: "-42%" }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="fixed top-1/2 left-1/2 z-[70] w-[95%] max-w-sm rounded-3xl border border-white/10 bg-[#11151a]/95 p-6 text-center shadow-[0_25px_60px_rgba(0,0,0,0.75)] sm:p-8"
          >
            <div className="pointer-events-none absolute -top-px left-12 right-12 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
            <button
              onClick={handleClose}
              className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-xl text-gray-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Zamknij okno"
            >
              <X size={20} />
            </button>

            {step === "choice" && (
              <>
                <h3 className="text-xl font-bold mb-2 text-white">Jak oceniasz współpracę z nami?</h3>
                <p className="text-xs text-gray-400 mb-6">
                  Twoja opinia pomaga rozwijać nasze usługi IT i serwis mobilny w regionie.
                </p>
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => setStep("positive")}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#ffb800] px-4 py-3 text-xs font-bold uppercase tracking-wider text-black shadow transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ThumbsUp size={16} /> Bardzo Dobrze (Polecam)
                  </button>
                  <button
                    onClick={() => setStep("negative")}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#333] bg-[#262626] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-300 transition-colors hover:bg-[#333] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <MessageSquareWarning size={16} className="text-gray-400" /> Mam uwagi do usługi
                  </button>
                </div>
              </>
            )}

            {step === "positive" && (
              <>
                <Star className="text-[#ffb800] mx-auto mb-3" size={48} />
                <h3 className="text-xl font-bold mb-2 text-white">Dziękujemy za zaufanie!</h3>
                <p className="mb-6 text-xs text-gray-400 leading-relaxed">
                  Będziemy niezmiernie wdzięczni za wystawienie krótkiej opinii w Google – to najlepsze wsparcie dla
                  naszej firmy!
                </p>
                <a
                  href={googleReviewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-center rounded-sm bg-[#ffb800] px-4 py-3 text-xs font-bold uppercase tracking-wider text-black shadow transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Dodaj opinię w Google
                </a>
              </>
            )}

            {step === "negative" && (
              <>
                <Mail className="text-red-500 mx-auto mb-3" size={48} />
                <h3 className="text-xl font-bold mb-2 text-white">Daj nam szansę to wyjaśnić</h3>
                <p className="mb-6 text-xs text-gray-400 leading-relaxed">
                  Przykro nam, że usługa nie spełniła w 100% Twoich oczekiwań. Napisz do nas bezpośrednio – natychmiast
                  zweryfikujemy sprawę i znajdziemy rozwiązanie.
                </p>
                <a
                  href="mailto:kontakt@technik-serwisu.pl"
                  className="flex min-h-11 items-center justify-center rounded-sm bg-red-600 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow transition-colors hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Napisz wiadomość e-mail
                </a>
              </>
            )}
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </ModalPortal>
  );
}
