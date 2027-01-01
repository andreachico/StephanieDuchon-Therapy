import { motion } from "framer-motion";
import { BookOpen, MessagesSquare } from "lucide-react";

const UeberMich = () => (
  <section id="ueber-mich" className="min-h-[100svh] flex items-center py-24 px-6">
    <div className="w-full max-w-6xl mx-auto grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:grid-rows-[auto_auto] items-start md:items-center gap-10 md:gap-x-16 md:gap-y-8 lg:gap-x-20">
      <div className="w-full max-w-md mx-auto md:max-w-none rounded-xl bg-primary p-3 md:col-start-1 md:row-start-1">
        <img
          src="/steffi.jpg"
          alt="Stephanie Duchon, Heilpraktikerin für Psychotherapie"
          className="w-full aspect-[4/5] object-cover object-top rounded-md"
          loading="lazy"
          width={1179}
          height={1156}
        />
      </div>
      <div className="font-body text-muted-foreground leading-relaxed md:col-start-2 md:row-start-1 md:row-span-2">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-heading font-medium text-foreground mb-8"
        >
          Über mich
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-6"
        >
        <p>
          Jahrgang 1981, alleinerziehende Mutter von drei Kindern. Seit 2023 arbeite ich in meiner eigenen Praxis in München und begleite Erwachsene und Jugendliche auf ihrem persönlichen Heilungsweg.
        </p>
        <div className="w-16 h-px bg-primary/40 my-8" />
        <h3 className="text-3xl font-heading text-foreground font-medium">Ausbildungen</h3>
        <ul className="space-y-4 text-left text-sm sm:text-base">
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Systemische Bild-, Gestalt- und Traumatherapie (Forum Gilching)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Ganzheitliches EMDR (Forum Gilching)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Somatic Experiencing nach Peter Levine, Beginner und Intermediate (Beufsverband der Akademischen Psychotherapeut:innen e.V.)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Fort- und Weiterbildungen zum Thema transgenerationale Traumatisierung (THZ München, Heike Gattnar u.a.)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Innere Kindarbeit (TherMedius) 
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Hypnosetherapie (TherMedius)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Fort- und Weiterbildungen zum Thema Nervensytem und dessen Regulation (verschiedene Anbieter)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Fort- und Weiterbildung zum Thema Autismusspektrum und ADHS/ADS (Johanniter-Unfall-Hilfe)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Pränatale Therapie / Metamorphose (Ute Schneider)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            Bachblüten-Psychotherapie, Aromatherapie, RIT Reflexintegration (verschiedene Anbieter)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">—</span>
            6 Jahre Begleitung einer Förderklasse für sozial-emotionalen Förderbedarf
          </li>
        </ul>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-10 rounded-lg border border-[#d6dad4] bg-[#f0f0eb] p-6 font-body leading-relaxed md:col-start-1 md:row-start-2 md:mt-0"
      >
        <h3 className="mb-6 text-3xl font-heading font-medium text-foreground">
          Supervision &amp; Lehre
        </h3>
        <div className="text-muted-foreground">
          <div className="pb-6">
            <div className="mb-3 flex items-center gap-3 text-[#48616a]">
              <MessagesSquare aria-hidden="true" className="h-5 w-5" />
              <h4 className="font-medium">Supervision</h4>
            </div>
            <p>
              Ich begleite andere therapeutisch Arbeitende als Supervisorin zu den Themen ganzheitliche Traumatherapie und Nervensystem.
            </p>
          </div>
          <div className="border-t border-[#d6dad4] pt-6">
            <div className="mb-3 flex items-center gap-3 text-[#48616a]">
              <BookOpen aria-hidden="true" className="h-5 w-5" />
              <h4 className="font-medium">Lehrtätigkeit</h4>
            </div>
            <p>
              Lehrauftrag am Forum Gilching für systemische Bild-, Gestalt- und Traumatherapie.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default UeberMich;
