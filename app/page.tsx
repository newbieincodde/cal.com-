import { Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesBento from "@/components/FeaturesBento";
import BentoCalendarGrid from "@/components/BentoCalendarGrid";
import IntegrationsGrid from "@/components/IntegrationsGrid";
import AgentsSection from "@/components/AgentsSection";
import TestimonialsAndCta from "@/components/TestimonialsAndCta";
import UserReviewsSection from "@/components/UserReviewsSection";
import EventsAndDiscoverSection from "@/components/EventsAndDiscoverSection";
import EnterpriseAndFaqSection from "@/components/EnterpriseAndFaqSection";
import CalFooter from "@/components/CalFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesBento />
        <BentoCalendarGrid />
        <IntegrationsGrid />
        <AgentsSection />
        <TestimonialsAndCta />
        <UserReviewsSection />
        <EventsAndDiscoverSection />
        <EnterpriseAndFaqSection />
      </main>
      <CalFooter />

      <a
        href="#cal-ai"
        aria-label="Open Cal.ai assistant"
        className="fixed right-5 bottom-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0f0f0f] shadow-lg transition-transform hover:scale-105"
      >
        <Sparkles size={20} />
      </a>
    </div>
  );
}
