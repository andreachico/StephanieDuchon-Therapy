import { motion } from "framer-motion";

const topics = [
  "Partnerschafts- und Beziehungsprobleme",
  "Ängste verschiedenster Art",
  "Verarbeitung belastender Erlebnisse aus der Vergangenheit",
  "Heilende Arbeit mit inneren Kindanteilen",
  "Prüfungsangst und Lernprobleme",
  "Beratung bei ADS/ADHS und Autismusspektrum-Störungen",
];

const Schwerpunkte = () => (
  <section id="schwerpunkte" className="min-h-[100svh] flex items-center py-24 px-6" style={{ background: "hsl(var(--section-sage))" }}>
    <div className="w-full max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-heading font-medium text-foreground text-center mb-4"
      >
        Schwerpunkte
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-center text-muted-foreground font-body mb-16 max-w-2xl mx-auto leading-relaxed"
      >
        Wichtig ist mir, meine Klient:innen dort abzuholen, wo sie gerade stehen, und ihren Heilungsweg individuell zu begleiten.
      </motion.p>
      <div className="space-y-4">
        {topics.map((topic, i) => (
          <motion.div
            key={topic}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex items-start gap-4 p-5 bg-background/60 rounded-sm border border-border"
          >
            <span className="text-primary font-heading text-2xl leading-none mt-0.5">✦</span>
            <p className="font-body text-foreground">{topic}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Schwerpunkte;
