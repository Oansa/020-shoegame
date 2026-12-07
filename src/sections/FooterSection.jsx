import React from "react";
import GlowFooter from "../components/GlowFooter";
import { useSlideTheme } from "../context/SlideThemeContext";

const FOOTER_COLUMNS = [
  {
    title: "Navigate",
    links: [
      { label: "Home", link: "#home" },
      { label: "Catalogue", link: "#catalogue" },
      { label: "Location", link: "#location" },
      { label: "Contact us", link: "#contact" },
    ],
  },
  {
    title: "Categories",
    links: [
      { label: "Shoes", link: "#catalogue" },
      { label: "Perfumes", link: "#catalogue" },
      { label: "Clothes", link: "#catalogue" },
      { label: "Caps", link: "#catalogue" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "WhatsApp", link: "https://wa.me/254702585885", newTab: true },
      {
        label: "TikTok",
        link: "https://www.tiktok.com/@020collectionshoegame",
        newTab: true,
      },
      {
        label: "Facebook",
        link: "https://www.facebook.com/p/020-ShoeGame-collection-100083176570157/",
        newTab: true,
      },
    ],
  },
];

export default function FooterSection() {
  const { theme } = useSlideTheme();

  return (
    <GlowFooter
      brand="020 SHOE GAME"
      brandLink="#home"
      columns={FOOTER_COLUMNS}
      background={theme.headerBg}
      wordmarkColor={theme.navbarBg}
      cardBorder={theme.footerCardBorder}
      glow={{
        core: theme.footerGlowCore,
        middle: theme.footerGlowMid,
        edge: theme.footerGlowEdge,
        drift: true,
      }}
      copyright="© {year} 020 Shoe Game — Kutus, Kenya. Deliveries available."
    />
  );
}
