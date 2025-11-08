"use client";

import { useState } from "react";
import { LiquidNavbar } from "@/components/layout/LiquidNavbar";
import { LiquidFooter } from "@/components/layout/LiquidFooter";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { ResumeBuildingShowcase } from "@/components/ResumeBuildingShowcase";
import { CTASection } from "@/components/CTASection";
import { ParallaxSection } from "@/components/ScrollAnimation";
import { SplashScreen } from "@/components/SplashScreen";

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      <SplashScreen onComplete={() => setShowSplash(false)} />
      
      {!showSplash && (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
          <LiquidNavbar />

          {/* Hero Section */}
          <HeroSection />

          {/* Features Section */}
          <FeaturesSection />

          {/* Resume Building Showcase */}
          <ParallaxSection speed={0.3}>
            <ResumeBuildingShowcase />
          </ParallaxSection>

          {/* CTA Section */}
          <CTASection />

          <LiquidFooter />
        </div>
      )}
    </>
  );
}
