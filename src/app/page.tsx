import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroScrollStory from "@/components/HeroScrollStory";
import KineticSentence from "@/components/KineticSentence";
import SelectedWork from "@/components/SelectedWork";
import ProcessSection from "@/components/ProcessSection";
import StickyNotesSection from "@/components/StickyNotesSection";
import Footer from "@/components/Footer";
import { getPortfolioSnapshot } from "@/lib/cms/repository";

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: {
    canonical: "https://patelmihir.vercel.app",
  },
};

export default async function Home() {
  const snapshot = await getPortfolioSnapshot();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <Navbar />
      <main className="flex-1 w-full">
        {/* Scenes 1–4: Intro plane & pixel glyph morph -> Scatter -> Fan arc -> Sky device dive */}
        <HeroScrollStory />
        {/* Scene 5: Black stage tumbling kinetic sentence with stickers */}
        <KineticSentence />
        {/* Selected Work with floating hover LinkPreview cards */}
        <SelectedWork projects={snapshot.projects} />
        {/* Capabilities, Interactive Skills, Experience & Education on deep charcoal */}
        <ProcessSection
          profile={snapshot.profile}
          experiences={snapshot.experiences}
          education={snapshot.education}
          skillCategories={snapshot.skillCategories}
        />
        {/* Scene 6: Tactile paper-grain engineering notes */}
        <StickyNotesSection notes={snapshot.notes} />
      </main>
      {/* Interactive StickerTrail Footer */}
      <Footer
        email={snapshot.profile.email}
        github={snapshot.profile.github}
        linkedin={snapshot.profile.linkedin}
        codechef={snapshot.profile.codechef}
        leetcode={snapshot.profile.leetcode}
      />
    </div>
  );
}
