"use client";

import { useEffect, useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import GrainOverlay from "@/components/GrainOverlay";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import HeroSection from "@/components/HeroSection";
import GamesShowcase from "@/components/GamesShowcase";
import StudioStory from "@/components/StudioStory";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import StatsSection, { StatsMarquee } from "@/components/StatsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { initSiteAnimations } from "@/lib/animations";
import { useSmoothScroll } from "@/lib/useSmoothScroll";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useSmoothScroll();

  useEffect(() => {
    if (isLoading) {
      return undefined;
    }

    return initSiteAnimations();
  }, [isLoading]);

  return (
    <>
      {isLoading ? <LoadingScreen onComplete={() => setIsLoading(false)} /> : null}
      <CustomCursor />
      <GrainOverlay />
      <Navbar />
      <ScrollProgress />
      <main id="top" className="relative overflow-hidden bg-bg text-text">
        <HeroSection />
        <StatsMarquee />
        <GamesShowcase />
        <StudioStory />
        <ServicesSection />
        <TeamSection />
        <StatsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
