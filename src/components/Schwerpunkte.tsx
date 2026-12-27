import { motion } from "framer-motion";

const topics = [
  "Bindungs- und Entwicklungstrauma",
  "Komplexes Trauma",
  "Verarbeitung belastender Erlebnisse aus der Vergangenheit und der Gegenwart, Monotrauma",
  "Heilende Arbeit mit inneren Anteilen und Innere-Kind-Arbeit",
  "Partnerschafts- und Beziehungsprobleme",
  "Prüfungsangst und Lernprobleme",
  "Ganzheitliche Beratung bei Neurodivergenz (ADS/ADHS und Autismusspektrum)",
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
            <span className="text-[#48616A] font-heading text-2xl leading-none mt-0.5">✦</span>
            <p className="font-body text-foreground">{topic}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Schwerpunkte;
