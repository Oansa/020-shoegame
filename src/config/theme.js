/**
 * Single tunable hold duration (in milliseconds) after each slide transition
 * before advancing to the next slide. Used by both Header and Catalogue.
 */
export const SLIDE_HOLD_MS = 6000;
export const HEADER_TRANSITION_MS = 900;
export const HEADER_CYCLE_MS = SLIDE_HOLD_MS + HEADER_TRANSITION_MS;

export const CATALOGUE_TRANSITION_MS = 1040;
export const CATALOGUE_INTERVAL_SEC = (SLIDE_HOLD_MS + CATALOGUE_TRANSITION_MS) / 1000;

/**
 * Shared colour states driven by the Header's active slide (l1 -> l2 -> l3).
 */
export const HEADER_THEMES = [
  {
    id: "l1",
    headerBg: "#FFFFFF",
    navbarBg: "#737373",
    navbarHoverBg: "#8D8D8D",
    navbarText: "#FFFFFF",
    heroText: "#141414",
    heroMuted: "#2B2B30",
    heroShadow: "0 1px 14px rgba(255, 255, 255, 0.82)",
    footerGlowCore: "rgba(115, 115, 115, 0.16)",
    footerGlowMid: "rgba(115, 115, 115, 0.08)",
    footerGlowEdge: "transparent",
    footerCardBorder: "rgba(115, 115, 115, 0.28)",
  },
  {
    id: "l2",
    headerBg: "#800020",
    navbarBg: "#450011",
    navbarHoverBg: "#69001A",
    navbarText: "#FFFFFF",
    heroText: "#FFFFFF",
    heroMuted: "rgba(255, 255, 255, 0.92)",
    heroShadow: "0 2px 16px rgba(15, 0, 4, 0.55)",
    footerGlowCore: "rgba(255, 190, 205, 0.16)",
    footerGlowMid: "rgba(255, 150, 175, 0.07)",
    footerGlowEdge: "transparent",
    footerCardBorder: "rgba(69, 0, 17, 0.42)",
  },
  {
    id: "l3",
    headerBg: "#5170ff",
    navbarBg: "#002bf1",
    navbarHoverBg: "#284DFF",
    navbarText: "#FFFFFF",
    heroText: "#FFFFFF",
    heroMuted: "rgba(255, 255, 255, 0.94)",
    heroShadow: "0 2px 16px rgba(0, 16, 88, 0.45)",
    footerGlowCore: "rgba(210, 222, 255, 0.22)",
    footerGlowMid: "rgba(170, 190, 255, 0.09)",
    footerGlowEdge: "transparent",
    footerCardBorder: "rgba(0, 43, 241, 0.35)",
  },
];

export const NAV_ITEMS = [
  { label: "Home", link: "#home" },
  { label: "Catalogue", link: "#catalogue" },
  { label: "Location", link: "#location" },
  { label: "Contact us", link: "#contact" },
];
