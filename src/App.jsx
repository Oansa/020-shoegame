import React, { Suspense, lazy } from "react";
import { SlideThemeProvider } from "./context/SlideThemeContext";
import Navbar from "./sections/Navbar";
import Header from "./sections/Header";

// Code-split everything below the fold
const CatalogueSection = lazy(() => import("./sections/CatalogueSection"));
const LocationSection = lazy(() => import("./sections/LocationSection"));
const ContactSection = lazy(() => import("./sections/ContactSection"));
const FooterSection = lazy(() => import("./sections/FooterSection"));

export default function App() {
  return (
    <SlideThemeProvider>
      <div className="min-h-screen w-full overflow-x-clip">
        <Navbar />
        <main>
          <Header />
          <section
            id="catalogue"
            aria-label="Catalogue"
            className="relative w-full min-h-[100dvh]"
          >
            <Suspense
              fallback={
                <div
                  className="w-full min-h-[100dvh] bg-[#572b2b]"
                  aria-hidden="true"
                />
              }
            >
              <CatalogueSection />
            </Suspense>
          </section>
          <section id="location" aria-label="Store Location">
            <Suspense
              fallback={
                <div
                  className="w-full min-h-[420px] bg-[#800020]"
                  aria-hidden="true"
                />
              }
            >
              <LocationSection />
            </Suspense>
          </section>
          <section id="contact" aria-label="Contact Us">
            <Suspense
              fallback={
                <div
                  className="w-full min-h-[380px] bg-white"
                  aria-hidden="true"
                />
              }
            >
              <ContactSection />
            </Suspense>
          </section>
        </main>
        <Suspense
          fallback={
            <div className="w-full min-h-[360px] bg-white" aria-hidden="true" />
          }
        >
          <FooterSection />
        </Suspense>
      </div>
    </SlideThemeProvider>
  );
}
