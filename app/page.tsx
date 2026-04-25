import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { LeadFormSection } from "@/components/sections/LeadFormSection";
import { ParticleFieldLoader } from "@/components/three/ParticleFieldLoader";
import { SquigglyArrow } from "@/components/ui/SquigglyArrow";

export default function Home() {
  return (
    <>
      <ParticleFieldLoader />
      <Navbar />

      <main>
        <HeroSection />

        {/* Arrow: problem → solution */}
        <div style={{ background: "#F8FAFC" }}>
          <SquigglyArrow className="py-2" />
        </div>

        <ProblemSection />
        <SolutionSection />

        {/* Arrow: how it works → features */}
        <div style={{ background: "#F8FAFC" }}>
          <SquigglyArrow className="py-2" />
        </div>

        <HowItWorksSection />
        <FeaturesSection />
        <PricingSection />
        <TestimonialsSection />
        <FAQSection />
        <LeadFormSection />
      </main>

      <Footer />
    </>
  );
}
