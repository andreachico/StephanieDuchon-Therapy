import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const methods = [
  "EMDR / Traumatherapie",
  "Systemische Bild-, Gestalt- und Traumatherapie",
  "Innere Kindarbeit mit Ego-State-Therapie",
  "Traumasensible Gesprächstherapie",
  "Pränatale Therapie / Metamorphose",
  "Nervensystem-Regulierung",
];

const Methoden = () => (
  <section id="methoden" className="min-h-[100svh] flex items-center py-24 px-6">
    <div className="w-full max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-heading font-medium text-foreground text-center mb-4"
      >
        Wie ich arbeite
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-center text-muted-foreground font-body mb-16 max-w-2xl mx-auto"
      >
        Meine therapeutischen Methoden sind darauf ausgerichtet, Sie individuell und in Ihrem eigenen Tempo zu begleiten.
      </motion.p>
      <div className="grid md:grid-cols-2 gap-4">
        {methods.map((method, i) => (
          <motion.div
            key={method}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            variants={fadeIn}
            className="p-6 rounded-sm bg-card border border-border hover:border-primary/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
              <p className="font-body text-foreground">{method}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Methoden;
