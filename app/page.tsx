"use client";

import Hero from "@/components/Hero";
import DevelopmentJourney from "@/components/DevelopmentJourney";
import DemoSection from "@/components/DemoSection";
import Creator from "@/components/Creator";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col font-sans selection:bg-white selection:text-black">
      <Hero />
      <DevelopmentJourney />
      <DemoSection />
      <Creator />
      <Footer />
    </main>
  );
}
