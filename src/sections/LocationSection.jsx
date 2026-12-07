import React from "react";
import mediaManifest from "../generated/mediaManifest.json";

const loc = mediaManifest.location;

export default function LocationSection() {
  return (
    <div
      className="w-full py-20 sm:py-28 px-5 sm:px-10 lg:px-16"
      style={{
        backgroundColor: "#800020",
        color: "#FFFFFF",
        fontFamily: "var(--font-methane)",
      }}
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="space-y-4">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-white/80 font-semibold">
            Visit The Store
          </p>
          <div className="space-y-2 text-[clamp(1.35rem,3vw,2.35rem)] font-semibold leading-[1.28] tracking-[-0.02em]">
            <p className="m-0">We are located in Kutus along Kutus - Sagana road</p>
            <p className="m-0">Close to Kianyaga Junction</p>
            <p className="m-0">Beside Kutus Business Center</p>
          </div>
        </div>

        <div
          className="w-full overflow-hidden rounded-2xl shadow-2xl"
          style={{ aspectRatio: loc.aspectRatio }}
        >
          <picture>
            <source
              type="image/avif"
              srcSet={loc.avifSrcSet}
              sizes="(max-width: 768px) 92vw, 45vw"
            />
            <source
              type="image/webp"
              srcSet={loc.webpSrcSet}
              sizes="(max-width: 768px) 92vw, 45vw"
            />
            <img
              src={loc.defaultWebp}
              alt="020 Shoe Game storefront signage in Kutus beside Kutus Business Center"
              width={loc.width}
              height={loc.height}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover block"
            />
          </picture>
        </div>
      </div>
    </div>
  );
}
