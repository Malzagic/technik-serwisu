import { ArrowUpRight, Building2, Music2 } from "lucide-react";

const YOUTUBE_CHANNEL_URL_PATTERN = /^https:\/\/(?:www\.)?youtube\.com\/(?:@[^/?#]+|channel\/[^/?#]+|c\/[^/?#]+|user\/[^/?#]+)/i;
// Set NEXT_PUBLIC_YOUTUBE_URL to a verified channel URL after launching the YouTube Shorts channel.
const youtubeChannelUrl = process.env.NEXT_PUBLIC_YOUTUBE_URL?.trim();

const socialLinks = [
  {
    label: "TikTok Technik-Serwisu",
    href: "https://www.tiktok.com/@technikserwisupm",
    icon: Music2,
  },
  {
    label: "Facebook Technik-Serwisu",
    href: "https://www.facebook.com/serwistechnikserwisu",
    icon: Building2,
  },
  ...(youtubeChannelUrl && YOUTUBE_CHANNEL_URL_PATTERN.test(youtubeChannelUrl)
    ? [{ label: "YouTube — Technik-Serwisu", href: youtubeChannelUrl, icon: ArrowUpRight }]
    : []),
];

export default function SocialProofSection() {
  return (
    <section className="border-y border-white/[0.07] bg-[#151816] px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <div>
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-amber-400">
            Media • realizacje • kulisy
          </span>
          <h2 className="mt-1 text-base font-bold text-white sm:text-lg">
            Zobacz kulisy naszego mobilnego warsztatu NV200 i prawdziwe naprawy krok po kroku
          </h2>
        </div>
        <nav aria-label="Media społecznościowe Technik-Serwisu" className="flex flex-wrap justify-center gap-2">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/10 bg-transparent px-4 py-2 text-xs font-semibold text-neutral-300 transition-colors hover:border-amber-400/30 hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Icon size={16} aria-hidden="true" />
              {label.startsWith("YouTube") ? "YouTube" : label.split(" ")[0]}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
