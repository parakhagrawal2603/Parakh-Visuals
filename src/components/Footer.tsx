const Footer = () => (
  <footer className="py-8 border-t border-border">
    <div className="container mx-auto px-4 text-center">
      <p className="font-display font-bold gradient-text text-lg mb-2">Parakh Visuals</p>
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
