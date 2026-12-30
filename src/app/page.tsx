import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WelcomeSection } from "@/components/WelcomeSection";
import { GolfSection } from "@/components/GolfSection";
import { LifestyleSection } from "@/components/LifestyleSection";
import { LivingSection } from "@/components/LivingSection";
import { CommunitySection } from "@/components/CommunitySection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <HeroSection />
        <WelcomeSection />
        <GolfSection />
        <LifestyleSection />
        <LivingSection />
        <CommunitySection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
