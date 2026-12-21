import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => (
  <section id="top" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-16">
    <div className="absolute inset-0">
      <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
      <div className="absolute inset-0" style={{ background: "var(--hero-gradient)" }} />
    </div>
    <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-sm font-body tracking-[0.3em] uppercase text-muted-foreground mb-4"
      >
        Heilpraktikerin für Psychotherapie
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="text-5xl md:text-7xl font-heading font-medium text-foreground mb-6"
      >
        Stephanie Duchon
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="text-lg font-body font-light text-muted-foreground max-w-xl mx-auto leading-relaxed"
      >
        Erwachsene, Kinder und Jugendliche wertschätzend und vertrauensvoll auf ihrem Weg begleiten.
      </motion.p>
      <motion.a
        href="#kontakt"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45 }}
        className="inline-block mt-8 px-8 py-3 bg-primary text-primary-foreground font-body text-sm tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity"
      >
        Kontakt aufnehmen
      </motion.a>
    </div>
  </section>
);

export default Hero;
