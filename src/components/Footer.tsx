import { MapPin, Clock, MessageCircle, Instagram } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-background border-t border-border pt-16 md:pt-20 pb-8">
    <div className="container-content px-5 md:px-6 grid md:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
      <div className="md:col-span-2">
        <img src={logo} alt="Best Zoo" className="h-14 w-auto mb-5" />
        <p className="text-muted-foreground max-w-sm leading-relaxed">
          Garantimos a longevidade e vitalidade do seu pet com um cuidado completo e sem estresse em Aldeia da Serra.
        </p>
      </div>

      <div>
        <h4 className="font-bold text-foreground mb-5">Contato</h4>
        <ul className="space-y-4 text-muted-foreground text-sm">
          <li className="flex gap-3 items-start">
            <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <span>Av. dos Patos, 103 - Aldeia da Serra, Barueri - SP</span>
          </li>
          <li className="flex gap-3 items-start">
            <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <span>Seg-Sex: 9h-19h | Sáb: 9h-17h</span>
          </li>
          <li className="flex gap-3 items-center">
            <MessageCircle className="w-4 h-4 text-primary shrink-0" />
            <a href="https://wa.me/551141920387" className="hover:text-primary transition-colors">(11) 41920-387</a>
          </li>
        </ul>
      </div>

      <div>
        <h4 className="font-bold text-foreground mb-5">Social</h4>
        <a
          href="https://www.instagram.com/bestzoobrasil/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex gap-3 text-muted-foreground hover:text-primary transition-colors text-sm items-center"
          aria-label="Instagram da Best Zoo"
        >
          <Instagram className="w-4 h-4" /> @bestzoobrasil
        </a>
        <div className="mt-6">
          <a href="https://wa.me/551141920387" className="btn-nav text-xs">
            Falar com Especialista
          </a>
        </div>
      </div>
    </div>

    <div className="container-content px-5 md:px-6 pt-8 border-t border-border text-center text-muted-foreground text-xs">
      © {new Date().getFullYear()} best zoo. Todos os direitos reservados.
    </div>
  </footer>
);

export default Footer;
