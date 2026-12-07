import React, { createContext, useContext, useEffect, useState } from "react";
import mediaManifest from "../generated/mediaManifest.json";
import { HEADER_CYCLE_MS, HEADER_THEMES } from "../config/theme";

const SlideThemeContext = createContext({
  step: 0,
  activeSlideIndex: 0,
  theme: HEADER_THEMES[0],
  setStep: () => {},
});

/**
 * Selects the viewport-appropriate AVIF URL for hero slides so preloads
 * and SVG <image> elements request the exact same resource.
 */
export function pickHeroImageSrc(slideId) {
  const entry = mediaManifest[slideId];
  if (!entry) return "";
  const w = typeof window !== "undefined" ? window.innerWidth : 1080;
  const targetW = w <= 640 ? 640 : 1080;
  return `/media/${slideId}-${targetW}.avif`;
}

export function SlideThemeProvider({ children }) {
  const [step, setStep] = useState(0);

  // Keep the slide timer running continuously regardless of scroll position
  // so the navbar and footer colours always stay synced with the header.
  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((prev) => prev + 1);
    }, HEADER_CYCLE_MS);
    return () => window.clearInterval(id);
  }, []);

  // Fetch l2 and l3 right after first paint so the first transition isn't delayed.
  useEffect(() => {
    let cancelled = false;
    const raf = window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        if (cancelled) return;
        ["l2", "l3"].forEach((slideId) => {
          const img = new window.Image();
          img.decoding = "async";
          img.src = pickHeroImageSrc(slideId);
        });
      }, 0);
    });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf);
    };
  }, []);

  const activeSlideIndex = ((step % HEADER_THEMES.length) + HEADER_THEMES.length) % HEADER_THEMES.length;
  const theme = HEADER_THEMES[activeSlideIndex] || HEADER_THEMES[0];

  return (
    <SlideThemeContext.Provider
      value={{ step, activeSlideIndex, theme, setStep }}
    >
      {children}
    </SlideThemeContext.Provider>
  );
}

export function useSlideTheme() {
  return useContext(SlideThemeContext);
}
