import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border" role="navigation" aria-label="Menu principal">
      <div className="container-content px-5 md:px-6 h-20 flex items-center justify-between">
        <a href="#" aria-label="Best Zoo - Página inicial">
          <img src={logo} alt="Best Zoo" className="h-12 w-auto" />
        </a>

        <div className="hidden lg:flex gap-6 text-sm font-medium text-muted-foreground">
          <a href="#sobre" className="hover:text-primary transition-colors">Sobre</a>
          <a href="#servicos" className="hover:text-primary transition-colors">Serviços</a>
          <a href="#equipe" className="hover:text-primary transition-colors">Equipe</a>
          <a href="#dicas" className="hover:text-primary transition-colors">Blog</a>
          <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
          <a href="#localizacao" className="hover:text-primary transition-colors">Localização</a>
        </div>

        <a href="https://wa.me/551141920387" className="hidden lg:inline-flex btn-nav" aria-label="Falar com Especialista via WhatsApp">
          Falar com Especialista
        </a>

        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-foreground" aria-label="Abrir menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-background border-b border-border px-5 pb-6 space-y-4">
          <a href="#sobre" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground hover:text-primary">Sobre</a>
          <a href="#servicos" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground hover:text-primary">Serviços</a>
          <a href="#equipe" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground hover:text-primary">Equipe</a>
          <a href="#dicas" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground hover:text-primary">Blog</a>
          <a href="#faq" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground hover:text-primary">FAQ</a>
          <a href="#localizacao" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground hover:text-primary">Localização</a>
          <a href="https://wa.me/551141920387" className="block btn-nav text-center">Falar com Especialista</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
