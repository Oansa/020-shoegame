import React, { useMemo } from "react";
import ShapeTransitionCard from "../components/ShapeTransitionCard";
import { HEADER_THEMES, HEADER_TRANSITION_MS } from "../config/theme";
import { pickHeroImageSrc, useSlideTheme } from "../context/SlideThemeContext";

const HERO_TILES = {
  tile1: {
    kind: "heroCopy",
    lines: ["FIND US IN KUTUS", "WE DO DELIVERIES TOO!"],
  },
  tile2: {
    kind: "heroCopy",
    lines: ["YOUR ONE STOP SHOP FOR", "SHOE WEAR, CLOTHES AND MORE"],
  },
  tile3: {
    kind: "heroTitle",
    title: "020 SHOE GAME",
    subtitle: "SHOP WITH THE BEST",
  },
};

export default function Header() {
  const { step, theme } = useSlideTheme();

  const slides = useMemo(
    () =>
      HEADER_THEMES.map((t) => ({
        image: {
          src: pickHeroImageSrc(t.id),
          alt: `020 Shoe Game featured footwear backdrop (${t.id})`,
        },
        textColor: t.heroText,
        mutedColor: t.heroMuted,
        textShadow: t.heroShadow,
        ...HERO_TILES,
      })),
    []
  );

  return (
    <section
      id="home"
      aria-label="020 Shoe Game Hero"
      className="relative w-full h-[100dvh] min-h-[540px] overflow-hidden"
      style={{
        backgroundColor: theme.headerBg,
        transition: "background-color 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <ShapeTransitionCard
        activeStep={step}
        slides={slides}
        shapeSettings={{
          preset: "steps",
          radius: 16,
          tilePadding: 14,
          previewState: 1,
        }}
        motionSettings={{
          trigger: "external",
          intro: "rise",
          transition: { type: "spring", duration: HEADER_TRANSITION_MS / 1000, bounce: 0.12 },
          stagger: 0.08,
          imageEffect: "zoom",
          imageDuration: HEADER_TRANSITION_MS / 1000,
        }}
        colorSettings={{
          textColor: theme.heroText,
          mutedColor: theme.heroMuted,
        }}
        typeSettings={{
          valueFont: {
            fontFamily: "var(--font-optigamma)",
            fontSize: "58px",
            fontWeight: 800,
            letterSpacing: "0.01em",
            lineHeight: "0.92em",
          },
          headingFont: {
            fontFamily: "var(--font-optigamma)",
            fontSize: "24px",
            fontWeight: 700,
            letterSpacing: "0.06em",
            lineHeight: "1.05em",
          },
          labelFont: {
            fontFamily: "var(--font-optigamma)",
            fontSize: "21px",
            fontWeight: 700,
            letterSpacing: "0.04em",
            lineHeight: "1.18em",
          },
          uppercase: true,
        }}
      />
    </section>
  );
}
