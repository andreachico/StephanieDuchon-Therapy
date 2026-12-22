import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

const Kontakt = () => (
  <section id="kontakt" className="min-h-[100svh] flex items-center py-24 px-6" style={{ background: "hsl(var(--section-sage))" }}>
    <div className="w-full max-w-5xl mx-auto text-center">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="text-sm font-body tracking-[0.3em] uppercase text-primary mb-4"
      >
        Der erste Schritt
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-heading font-medium text-foreground mb-4"
      >
        Kontakt
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-lg font-body font-light text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-16"
      >
        Sie haben Fragen oder möchten einen Termin vereinbaren? Ich freue mich, von Ihnen zu hören.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="grid md:grid-cols-3 gap-8"
      >
        <a href="tel:017681110113" className="flex flex-col items-center gap-3 p-6 bg-background/60 rounded-sm border border-border hover:border-primary/30 transition-colors group">
          <Phone className="w-5 h-5 text-primary" />
          <span className="font-body text-sm text-muted-foreground group-hover:text-foreground transition-colors">0176 / 811 10 113</span>
        </a>
        <a href="mailto:stephanie_duchon@web.de" className="flex flex-col items-center gap-3 p-6 bg-background/60 rounded-sm border border-border hover:border-primary/30 transition-colors group">
          <Mail className="w-5 h-5 text-primary" />
          <span className="font-body text-sm text-muted-foreground group-hover:text-foreground transition-colors">stephanie_duchon@web.de</span>
        </a>
        <div className="flex flex-col items-center gap-3 p-6 bg-background/60 rounded-sm border border-border">
          <MapPin className="w-5 h-5 text-primary" />
          <span className="font-body text-sm text-muted-foreground text-center">
            Aindorferstraße 128a<br />80689 München
          </span>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Kontakt;
