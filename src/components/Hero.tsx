import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => (
  <section id="top" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-16">
    <div className="absolute inset-0 hidden md:block">
      <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
      <div className="absolute inset-0" style={{ background: "var(--hero-gradient)" }} />
    </div>
    <svg
      aria-hidden="true"
      viewBox="0 0 390 720"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full text-primary opacity-[0.08] md:hidden"
    >
      <defs>
        <g id="hero-leaf-branch">
          <path d="M22 706C62 617 92 517 108 414S135 181 197 83" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M89 520C53 508 35 479 30 447c40 9 59 32 59 73Z" />
          <path d="M87 535c11-35 35-55 71-59-12 38-35 59-71 59Z" />
          <path d="M109 390c-35-9-53-33-57-67 36 7 55 31 57 67Z" />
          <path d="M110 393c10-35 35-57 71-62-11 38-35 60-71 62Z" />
          <path d="M133 249c-24-14-35-39-32-66 28 12 38 35 32 66Z" />
          <path d="M141 275c6-33 27-54 57-61-4 34-23 56-57 61Z" />
        </g>
      </defs>
      <g fill="currentColor">
        <use href="#hero-leaf-branch" transform="translate(-32 0)" />
        <use href="#hero-leaf-branch" transform="translate(422 0) scale(-1 1)" />
      </g>
    </svg>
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
        Erwachsene und Jugendliche wertschätzend und vertrauensvoll auf ihrem Weg zu begleiten, ist mir ein großes Anliegen. Wichtig ist mir vor allem, meine Klient:innen dort abzuholen, wo sie in ihrer Entwicklung gerade stehen, sie in ihrem eigenen Tempo den nächsten Schritt gehen zu lassen und ihren Heilungsweg individuell zu begleiten.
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
