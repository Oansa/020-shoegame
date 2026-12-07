import React from "react";
import SocialWidget from "../components/SocialWidget";

const SOCIAL_LINKS = [
  {
    id: "tiktok",
    label: "TikTok",
    ariaLabel: "Follow 020 Shoe Game on TikTok",
    href: "https://www.tiktok.com/@020collectionshoegame",
  },
  {
    id: "facebook",
    label: "Facebook",
    ariaLabel: "Visit 020 Shoe Game on Facebook",
    href: "https://www.facebook.com/p/020-ShoeGame-collection-100083176570157/",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    ariaLabel: "Chat with 020 Shoe Game on WhatsApp",
    href: "https://wa.me/254702585885",
  },
];

export default function ContactSection() {
  return (
    <div
      className="w-full bg-white text-[#141414] py-20 sm:py-28 px-5 sm:px-10"
      style={{ fontFamily: "var(--font-methane)" }}
    >
      <div className="mx-auto max-w-2xl flex flex-col items-center text-center gap-8">
        <div className="space-y-4">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#555555] font-semibold">
            Connect With Us
          </p>
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold tracking-[-0.025em] leading-[1.12] m-0">
            Ready to step up your style?
          </h2>
          <p className="text-[clamp(1rem,1.8vw,1.15rem)] leading-[1.65] text-[#404045] m-0">
            Explore our freshest arrivals and daily looks on TikTok and Facebook,
            or message us directly on WhatsApp for quick size checks, orders, and
            fast deliveries straight from Kutus.
          </p>
        </div>

        <SocialWidget links={SOCIAL_LINKS} />
      </div>
    </div>
  );
}
