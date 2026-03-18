import { ChevronRight } from "lucide-react";

const CTASection = () => (
  <section className="section-padding bg-primary relative overflow-hidden">
    <div className="absolute inset-0 opacity-10 pointer-events-none">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-foreground rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary-foreground rounded-full blur-[100px] translate-x-1/3 translate-y-1/3" />
    </div>

    <div className="max-w-4xl mx-auto text-center relative z-10">
      <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-primary-foreground mb-6 leading-tight">
        Pronto para dar ao seu pet o cuidado que ele merece?
      </h2>
      <p className="text-lg md:text-xl text-primary-foreground/70 mb-10 max-w-2xl mx-auto">
        Agende agora uma consulta e experimente o padrão Best Zoo de atendimento. Sem estresse para o seu pet, sem preocupação para você.
      </p>
      <a
        href="https://wa.me/551141920387"
        className="bg-secondary text-secondary-foreground px-10 md:px-12 py-4 md:py-5 rounded-2xl font-black text-lg md:text-xl hover:bg-primary-foreground hover:text-primary transition-all duration-300 inline-flex items-center gap-3 shadow-2xl"
        aria-label="Agendar consulta via WhatsApp"
      >
        Agendar via WhatsApp <ChevronRight className="w-5 h-5" />
      </a>
    </div>
  </section>
);

export default CTASection;
