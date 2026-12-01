import type { PricingItem } from "../types/pricing";

export interface CategorizedPricingItem extends PricingItem {
  resolvedCategory: string;
}

export function normalizeSearchText(value: string): string {
  return value
    .replace(/[łŁ]/g, "l")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function stemSearchWord(word: string): string {
  return word.length > 4 ? word.slice(0, -2) : word;
}

export function inferPricingCategory(item: PricingItem): string {
  if (item.category?.trim()) return item.category.trim();
  const haystack =
    `${item.model} ${item.serviceName} ${item.subcategory} ${item.keywords} ${item.description}`.toLowerCase();
  if (/iphone|apple|ios/.test(haystack)) return "Smartfony - Apple iPhone";
  if (/samsung|galaxy/.test(haystack)) return "Smartfony - Samsung";
  if (/xiaomi|poco|redmi/.test(haystack)) return "Smartfony - Xiaomi/POCO";
  if (/tablet|ipad/.test(haystack)) return "Tablety";
  if (/ps5|ps4|xbox|switch|console|konsol/.test(haystack)) return "Konsole i Akcesoria";
  if (/laptop|notebook|pc|komputer/.test(haystack)) return "Laptopy i Komputery";
  if (/sieć|lan|wifi|nas|backup|b2b|it\b|serwer/.test(haystack)) return "Infrastruktura IT & B2B";
  if (/dojazd|logist|paczkomat|dostawa/.test(haystack)) return "Logistyka i Dojazd";
  if (/android|smartfon|telefon|gsm/.test(haystack)) return "Smartfony - Inne Marki";
  return "Inne";
}

export function filterPricingItems(
  items: CategorizedPricingItem[],
  searchTerm: string,
  category: string,
): CategorizedPricingItem[] {
  const queryWords = normalizeSearchText(searchTerm)
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map(stemSearchWord);

  return items.filter(item => {
    const categoryMatch = category === "Wszystkie" || item.resolvedCategory === category;
    if (!categoryMatch) return false;
    if (queryWords.length === 0) return true;

    const textWords = normalizeSearchText([
      item.model,
      item.serviceName,
      item.subcategory,
      item.keywords,
      item.description,
      item.category,
      item.resolvedCategory,
      item.tags ?? "",
    ].join(" "))
      .split(/[^a-z0-9]+/)
      .filter(Boolean);

    return queryWords.every(word => textWords.some(textWord => textWord.startsWith(word)));
  });
}
