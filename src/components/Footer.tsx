const Footer = () => (
  <footer className="page-footer py-8 px-6 border-t border-border">
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="font-body text-xs text-muted-foreground text-center">
        © {new Date().getFullYear()} Stephanie Duchon — Heilpraktikerin für Psychotherapie
      </p>
      <p className="font-body text-xs text-muted-foreground">
        München · Aindorferstraße 128a
      </p>
    </div>
  </footer>
);

export default Footer;
