"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ReviewRequestButton } from "./HomeInteractions";

const reviews = [
  {
    id: "covall1",
    author: "covall1",
    rating: 5,
    text: "Polecam, naprawa sprzętu DeWalt oraz serwis techniczny na najwyższym poziomie.",
    source: "Google",
  },
  {
    id: "marcin-puzerewski",
    author: "Marcin Puzerewski",
    rating: 5,
    text: "Ekspresowa naprawa adaptera Wi-Fi. Odbiór i zwrot pod drzwi. Bardzo dobre ceny i profesjonalna obsługa.",
    source: "Google",
  },
  {
    id: "adam-czerwinski",
    author: "Adam Czerwiński",
    rating: 5,
    text: "Super wykonana praca i szybko. Polecam",
    source: "Google",
  },
  {
    id: "review-placeholder-4",
    author: "Weronika Patla",
    rating: 5,
    text: "Serdecznie polecam! Usługa wykonana sprawnie i profesjonalnie. Telefon został odblokowany, wszystko działa bez zarzutu. Bardzo miła obsługa i szybka pomoc. Jestem bardzo zadowolona, dziękuję i polecam! 😊",
    source: "Google",
  },
  {
    id: "review-placeholder-5",
    author: "Boleboro",
    rating: 5,
    text: "Szybka sprawa, fajnie",
    source: "Google",
  },
  {
    id: "review-placeholder-6",
    author: "Maister",
    rating: 5,
    text: "Wszystko super, polecam 💪",
    source: "Google",
  },
];

export default function ReviewsCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(1);
  const [firstVisibleIndex, setFirstVisibleIndex] = useState(0);

  useEffect(() => {
    const updateVisibleCount = () => {
      setVisibleCount(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const goToIndex = useCallback((index: number) => {
    const viewport = viewportRef.current;
    const target = viewport?.children[0]?.children[index] as HTMLElement | undefined;
    if (!viewport || !target) return;

    const targetOffset =
      target.getBoundingClientRect().left - viewport.getBoundingClientRect().left + viewport.scrollLeft;
    viewport.scrollTo({ left: targetOffset, behavior: "smooth" });
    setFirstVisibleIndex(index);
  }, []);

  const handleScroll = useCallback(() => {
    const viewport = viewportRef.current;
    const track = viewport?.children[0];
    if (!viewport || !track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    const index = cards.reduce((nearestIndex, card, cardIndex) => {
      const viewportLeft = viewport.getBoundingClientRect().left;
      const currentOffset = cards[nearestIndex].getBoundingClientRect().left - viewportLeft + viewport.scrollLeft;
      const nextOffset = card.getBoundingClientRect().left - viewportLeft + viewport.scrollLeft;
      const currentDistance = Math.abs(currentOffset - viewport.scrollLeft);
      const nextDistance = Math.abs(nextOffset - viewport.scrollLeft);
      return nextDistance < currentDistance ? cardIndex : nearestIndex;
    }, 0);

    setFirstVisibleIndex(index);
  }, []);

  const lastPageIndex = Math.max(0, Math.ceil(reviews.length / visibleCount) - 1);
  const currentPage = Math.min(lastPageIndex, Math.floor(firstVisibleIndex / visibleCount));
  const rangeStart = Math.min(firstVisibleIndex + 1, reviews.length);
  const rangeEnd = Math.min(firstVisibleIndex + visibleCount, reviews.length);

  return (
    <>
      <div
        ref={viewportRef}
        onScroll={handleScroll}
        className="mt-10 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="region"
        aria-label="Opinie klientów"
      >
        <div className="flex items-stretch gap-5">
          {reviews.map(review => (
            <div
              key={review.id}
              className="w-full shrink-0 snap-start md:basis-[calc((100%_-_1.25rem)/2)] lg:basis-[calc((100%_-_2.5rem)/3)]"
            >
              <article className="flex h-full flex-col rounded-2xl border border-white/[0.07] bg-[#1c1c1c] p-6">
                <div className="flex justify-between gap-3">
                  <div className="flex text-[#ffb800]" role="img" aria-label={`${review.rating} na 5 gwiazdek`}>
                    {[...Array(review.rating)].map((_, index) => (
                      <Star key={index} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[#ffb800]">{review.source}</span>
                </div>
                <p className="mt-5 flex-1 text-sm italic leading-relaxed text-neutral-300">&quot;{review.text}&quot;</p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-white">— {review.author}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-neutral-500" aria-live="polite">
          Wyświetlono {rangeStart}–{rangeEnd} z {reviews.length} opinii Google
        </p>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-label="Wybierz stronę opinii">
            {Array.from({ length: lastPageIndex + 1 }, (_, page) => (
              <button
                key={page}
                type="button"
                aria-label={`Pokaż opinie ${page * visibleCount + 1}–${Math.min(
                  (page + 1) * visibleCount,
                  reviews.length,
                )}`}
                aria-current={currentPage === page ? "true" : undefined}
                onClick={() => goToIndex(page * visibleCount)}
                className={`h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb800] ${
                  currentPage === page ? "w-5 bg-[#ffb800]" : "w-2 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Poprzednie opinie"
            disabled={firstVisibleIndex === 0}
            onClick={() => goToIndex(Math.max(0, currentPage * visibleCount - visibleCount))}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-neutral-300 transition-colors hover:border-[#ffb800]/40 hover:text-[#ffb800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb800] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Następne opinie"
            disabled={currentPage >= lastPageIndex}
            onClick={() => goToIndex(Math.min((currentPage + 1) * visibleCount, reviews.length - 1))}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-neutral-300 transition-colors hover:border-[#ffb800]/40 hover:text-[#ffb800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb800] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <ReviewRequestButton className="mx-auto mt-8 flex min-h-11 rounded-2xl border border-[#ffb800] px-7 py-3 text-xs font-extrabold uppercase tracking-wider text-[#ffb800] transition-colors hover:bg-[#ffb800] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb800]">
        Dodaj opinię
      </ReviewRequestButton>
    </>
  );
}
