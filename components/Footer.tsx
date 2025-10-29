const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="section-padding bg-secondary/30 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-muted-foreground">
              © {currentYear} Votre Nom. Tous droits réservés.
            </p>
          </div>

          <div className="flex gap-6">
            <a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Mentions légales
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Politique de confidentialité
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            Conçu avec passion 💙 | Développeur Full Stack & Analyste de Données
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
