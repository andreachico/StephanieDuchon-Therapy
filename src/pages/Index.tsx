import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Methoden from "@/components/Methoden";
import Schwerpunkte from "@/components/Schwerpunkte";
import UeberMich from "@/components/UeberMich";
import Kontakt from "@/components/Kontakt";
import Footer from "@/components/Footer";
import { useSectionScroll } from "@/hooks/use-section-scroll";

const Index = () => {
  useSectionScroll();

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main className="page-sections">
        <Hero />
        <Methoden />
        <Schwerpunkte />
        <UeberMich />
        <Kontakt />
      </main>
      <Footer />
    </MotionConfig>
  );
};

export default Index;
