import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ProblemStatement from "@/components/ProblemStatement";
import ThreePillars from "@/components/ThreePillars";
import HowItWorks from "@/components/HowItWorks";
import Coaches from "@/components/Coaches";
import FMScore from "@/components/FMScore";
import Pricing from "@/components/Pricing";
import FinalCTA from "@/components/FinalCTA";

export default function LandingPage() {
  return (
    <main>
      <Nav />
      <Hero />
      <ProblemStatement />
      <ThreePillars />
      <HowItWorks />
      <Coaches />
      <FMScore />
      <Pricing />
      <FinalCTA />
    </main>
  );
}
