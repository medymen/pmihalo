import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src={logo} alt="Ing. Pavel Mihalo logo" className="w-12 h-12 object-contain" />
            <span className="text-xl font-bold text-foreground">Ing. Pavel Mihalo</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-foreground hover:text-trust-blue transition-colors">Služby</a>
            <a href="#about" className="text-foreground hover:text-trust-blue transition-colors">O mně</a>
            <a href="#contact" className="text-foreground hover:text-trust-blue transition-colors">Kontakt</a>
          </nav>
          
          <Button variant="default" className="hidden md:block" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Získat nabídku
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;