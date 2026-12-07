import React from "react";
import ApertureSlider from "../components/ApertureSlider";
import mediaManifest from "../generated/mediaManifest.json";
import { CATALOGUE_INTERVAL_SEC } from "../config/theme";

const CATALOGUE_ITEMS = [
  {
    id: "shoe",
    title: "Shoes",
    shortLabel: "Shoes",
    category: "01 / Signature Footwear",
    statement:
      "Command every room from the ground up with silhouettes built for presence and enduring comfort. Step into the pair that turns everyday motion into a statement.",
    alt: "Signature brown leather shoes at 020 Shoe Game",
    bgColor: "#572b2b",
    inkColor: "#FBF7F5",
    mutedColor: "rgba(251, 247, 245, 0.74)",
    media: mediaManifest.shoe,
  },
  {
    id: "perfume",
    title: "Perfumes",
    shortLabel: "Perfumes",
    category: "02 / Fine Fragrances",
    statement:
      "Leave an unforgettable signature in the air long after you have left the room. Curated scents crafted to elevate your presence from morning focus to midnight.",
    alt: "Fine citrus and aromatic perfume bottle at 020 Shoe Game",
    bgColor: "#1c4725",
    inkColor: "#F4FAF5",
    mutedColor: "rgba(244, 250, 245, 0.74)",
    media: mediaManifest.perfume,
  },
  {
    id: "cloth",
    title: "Clothes",
    shortLabel: "Clothes",
    category: "03 / Curated Apparel",
    statement:
      "Tailored streetwear and sharp essentials cut to move effortlessly with your ambition. Dress with quiet authority and own every setting you walk into.",
    alt: "Curated apparel collection on rack at 020 Shoe Game",
    bgColor: "#ededed",
    inkColor: "#141414",
    mutedColor: "rgba(20, 20, 20, 0.68)",
    media: mediaManifest.cloth,
  },
  {
    id: "cap",
    title: "Caps",
    shortLabel: "Caps",
    category: "04 / Structured Headwear",
    statement:
      "Precision-stitched crowns that frame your look with effortless edge and polish. Top off your rotation with the finishing detail that sets the standard.",
    alt: "Structured two-tone cap at 020 Shoe Game",
    bgColor: "#643600",
    inkColor: "#FCF6EE",
    mutedColor: "rgba(252, 246, 238, 0.74)",
    media: mediaManifest.cap,
  },
];

export default function CatalogueSection() {
  return (
    <div className="relative w-full min-h-[100dvh]">
      <ApertureSlider
        projects={CATALOGUE_ITEMS}
        selectedProjectsLabel="Explore Collection"
        autoPlay={true}
        interval={CATALOGUE_INTERVAL_SEC}
        panelWidth={34}
        contentPadding={48}
        showThumbnails={true}
        thumbnailLimit={4}
      />
    </div>
  );
}
