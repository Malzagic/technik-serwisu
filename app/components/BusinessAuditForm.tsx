"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Loader2 } from "lucide-react";

export default function BusinessAuditForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const companyOrName = String(formData.get("companyOrName") ?? "").trim();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: companyOrName,
          email: formData.get("email"),
          phone: formData.get("phone"),
          message: "Proszę o kontakt w sprawie bezpłatnego audytu infrastruktury IT.",
          serviceType: "Bezpłatny audyt IT dla firmy",
        }),
      });

      const result: unknown = await response.json();
      if (!response.ok) {
        const message =
          result && typeof result === "object" && "error" in result && typeof result.error === "string"
            ? result.error
            : "Nie udało się wysłać zgłoszenia. Spróbuj ponownie.";
        throw new Error(message);
      }

      form.reset();
      setStatus({ type: "success", message: "Dziękujemy — skontaktujemy się w sprawie audytu IT." });
    } catch (error) {
      console.error("Business audit request failed:", error);
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Wystąpił błąd. Spróbuj ponownie lub zadzwoń.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-[#333333] bg-[#111111] p-6">
      <div>
        <label htmlFor="audit-company" className="mb-1 block text-[11px] font-mono uppercase text-gray-400">
          Nazwa firmy / imię i nazwisko
        </label>
        <input
          id="audit-company"
          name="companyOrName"
          type="text"
          required
          autoComplete="organization"
          placeholder="np. Firma / Jan Kowalski"
          className="min-h-11 w-full rounded-lg border border-[#333333] bg-[#1a1a1a] px-4 py-3 text-xs font-medium text-white placeholder:text-gray-500 focus:border-[#ffb800] focus:outline-none focus:ring-2 focus:ring-[#ffb800]/40"
        />
      </div>

      <div>
        <label htmlFor="audit-phone" className="mb-1 block text-[11px] font-mono uppercase text-gray-400">
          Numer telefonu kontaktowego
        </label>
        <input
          id="audit-phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder="+48 500 000 000"
          className="min-h-11 w-full rounded-lg border border-[#333333] bg-[#1a1a1a] px-4 py-3 text-xs font-medium text-white placeholder:text-gray-500 focus:border-[#ffb800] focus:outline-none focus:ring-2 focus:ring-[#ffb800]/40"
        />
      </div>

      <div>
        <label htmlFor="audit-email" className="mb-1 block text-[11px] font-mono uppercase text-gray-400">
          Adres e-mail
        </label>
        <input
          id="audit-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="kontakt@twojafirma.pl"
          className="min-h-11 w-full rounded-lg border border-[#333333] bg-[#1a1a1a] px-4 py-3 text-xs font-medium text-white placeholder:text-gray-500 focus:border-[#ffb800] focus:outline-none focus:ring-2 focus:ring-[#ffb800]/40"
        />
      </div>

      {status && (
        <p role={status.type === "error" ? "alert" : "status"} className="text-sm text-neutral-200">
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#ffb800] px-4 py-3 text-xs font-black uppercase tracking-wider text-black shadow-lg transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Wysyłanie…
          </>
        ) : (
          <>
            <span>Zamów bezpłatny audyt</span>
            <ArrowRight size={16} />
          </>
        )}
      </button>
    </form>
  );
}
