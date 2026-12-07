import React, { useEffect, useState } from "react";
import GooeyNavbar from "../components/GooeyNavbar";
import { NAV_ITEMS } from "../config/theme";
import { useSlideTheme } from "../context/SlideThemeContext";

export default function Navbar() {
  const { theme } = useSlideTheme();
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1024
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isTinyPhone = viewportWidth <= 420;
  const isTabletOrSmall = viewportWidth <= 768;

  const sizing = isTinyPhone
    ? {
        fontSize: 10,
        letterSpacing: 0.25,
        paddingX: 9,
        paddingY: 17,
        gap: 5,
        neighborPush: 3,
        glowSize: 55,
      }
    : isTabletOrSmall
      ? {
          fontSize: 11.5,
          letterSpacing: 0.5,
          paddingX: 13,
          paddingY: 16,
          gap: 8,
          neighborPush: 6,
          glowSize: 75,
        }
      : {
          fontSize: 13,
          letterSpacing: 0.8,
          paddingX: 18,
          paddingY: 15,
          gap: 12,
          neighborPush: 9,
          glowSize: 90,
        };

  return (
    <header
      className="fixed top-3 right-3 sm:top-5 sm:right-5 z-50 max-w-[calc(100vw-16px)]"
      aria-label="Primary Navigation"
    >
      <GooeyNavbar
        items={NAV_ITEMS}
        pillColor={theme.navbarBg}
        hoverPillColor={theme.navbarHoverBg}
        textColor={theme.navbarText}
        hoverTextColor={theme.navbarText}
        font={{
          fontFamily: "var(--font-methane)",
          fontWeight: 600,
          lineHeight: "1em",
        }}
        uppercase={true}
        letterSpacing={sizing.letterSpacing}
        fontSize={sizing.fontSize}
        paddingX={sizing.paddingX}
        paddingY={sizing.paddingY}
        gap={sizing.gap}
        neighborPush={sizing.neighborPush}
        glowSize={sizing.glowSize}
        cornerRadius="999px"
        anchorEdge="right"
        neckRatio={0.4}
        activeFrom="section"
        scrollDuration={700}
        scrollOffset={0}
        activePreview={1}
      />
    </header>
  );
}
