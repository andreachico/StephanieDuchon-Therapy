import { motion } from "framer-motion";

const UeberMich = () => (
  <section id="ueber-mich" className="min-h-[100svh] flex items-center py-24 px-6">
    <div className="w-full max-w-3xl mx-auto text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-heading font-medium text-foreground mb-12"
      >
        Über mich
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="space-y-6 font-body text-muted-foreground leading-relaxed"
      >
        <p>
          Jahrgang 1981, Mutter von drei Kindern. Seit 2023 arbeite ich in meiner eigenen Praxis in München und begleite Erwachsene, Kinder und Jugendliche auf ihrem persönlichen Heilungsweg.
        </p>
        <div className="w-16 h-px bg-primary/40 mx-auto my-8" />
        <h3 className="text-2xl font-heading text-foreground font-medium">Ausbildungen</h3>
        <ul className="space-y-2 text-left max-w-xl mx-auto text-sm">
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Ganzheitliches EMDR und Systemische Bild-, Gestalt- und Traumatherapie (Forum Gilching)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Pränatale Therapie / Metamorphose (Ute Schneider)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Hypnosetherapie und innere Kindarbeit (TherMedius)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Autismusspektrum-Störungen und ADHS/ADS (Johanniter-Unfall-Hilfe)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Bachblüten-Psychotherapie, Aromatherapie, RIT Reflexintegration
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            5 Jahre Begleitung einer Förderklasse für sozial-emotionalen Förderbedarf
          </li>
        </ul>
      </motion.div>
    </div>
  </section>
);

export default UeberMich;
