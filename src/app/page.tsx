import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroScrollStory from "@/components/HeroScrollStory";
import KineticSentence from "@/components/KineticSentence";
import SelectedWork from "@/components/SelectedWork";
import ProcessSection from "@/components/ProcessSection";
import StickyNotesSection from "@/components/StickyNotesSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://patelmihir.vercel.app",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <Navbar />
      <main className="flex-1 w-full">
        {/* Scenes 1–4: Intro plane & pixel glyph morph -> Scatter -> Fan arc -> Sky device dive */}
        <HeroScrollStory />
        {/* Scene 5: Black stage tumbling kinetic sentence with stickers */}
        <KineticSentence />
        {/* Selected Work with floating hover LinkPreview cards */}
        <SelectedWork />
        {/* Capabilities, Experience & Education on deep charcoal */}
        <ProcessSection />
        {/* Scene 6: Tactile paper-grain sticky notes */}
        <StickyNotesSection />
      </main>
      {/* Interactive StickerTrail Footer */}
      <Footer />
    </div>
  );
}
