import { Check } from "lucide-react";

const featured = {
  quote: "O atendimento da Best Zoo mudou minha relação com as visitas ao veterinário. O manejo gentil realmente funciona — meu gato nem percebeu a vacina! Finalmente encontrei um lugar onde me sinto segura em deixar meu pet.",
  name: "Mariana Silva",
  role: "Tutora do Oliver",
};

const others = [
  { quote: "Serviço impecável e profissionais extremamente cuidadosos. Meu cachorro adora ir lá!", name: "Ricardo Mendes", role: "Tutor do Thor" },
  { quote: "A integração clínica + pet shop facilita muito a vida. Tudo em um só lugar com qualidade premium.", name: "Camila Rocha", role: "Tutora da Luna" },
  { quote: "Diagnóstico preciso e rápido. A equipe transmite confiança do início ao fim do atendimento.", name: "Fernando Alves", role: "Tutor do Max" },
  { quote: "Minha gata era traumatizada com veterinários. Na Best Zoo, ela finalmente ficou calma durante a consulta.", name: "Patrícia Santos", role: "Tutora da Mia" },
];

const Testimonials = () => (
  <section id="depoimentos" className="section-padding bg-foreground" aria-label="Depoimentos de clientes">
    <div className="container-content">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <span className="text-secondary font-bold tracking-widest uppercase text-sm">Prova Social</span>
          <h2 className="text-4xl md:text-5xl font-black mt-4 mb-8 text-primary-foreground">
            O que dizem os tutores de Aldeia da Serra.
          </h2>

          <div className="bg-primary-foreground/10 p-8 rounded-3xl backdrop-blur-lg border border-primary-foreground/10">
            <p className="text-xl md:text-2xl italic leading-relaxed mb-6 text-primary-foreground/90">
              "{featured.quote}"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary-foreground/20 rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg">
                {featured.name[0]}
              </div>
              <div>
                <p className="font-bold text-primary-foreground">{featured.name}</p>
                <p className="text-sm text-primary-foreground/60">{featured.role}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {others.map((t, i) => (
            <div key={i} className="bg-primary-foreground/5 p-6 rounded-2xl border border-primary-foreground/5">
              <div className="flex text-secondary mb-3 gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <Check key={j} className="w-3.5 h-3.5" aria-hidden="true" />
                ))}
              </div>
              <p className="text-sm text-primary-foreground/70 mb-4 leading-relaxed">"{t.quote}"</p>
              <p className="text-xs font-bold text-primary-foreground">{t.name}</p>
              <p className="text-xs text-primary-foreground/50">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Testimonials;
