import { motion } from "framer-motion";
import { Stethoscope, ShoppingBag, HeartPulse, Syringe, Search, Sparkles } from "lucide-react";

const services = [
  {
    title: "Clínica Veterinária Especializada",
    desc: "Consultas, exames e tratamentos com foco no bem-estar integral e diagnósticos precisos para cães e gatos.",
    icon: <Stethoscope className="w-7 h-7" />,
  },
  {
    title: "Vacinação e Medicina Preventiva",
    desc: "Protocolos de vacinação atualizados e acompanhamento preventivo para garantir a longevidade do seu pet.",
    icon: <Syringe className="w-7 h-7" />,
  },
  {
    title: "Manejo Gentil (Stress-Free)",
    desc: "Protocolos que eliminam o trauma das visitas ao veterinário, respeitando o ritmo e o conforto do animal.",
    icon: <HeartPulse className="w-7 h-7" />,
  },
  {
    title: "Diagnósticos de Alta Precisão",
    desc: "Exames laboratoriais e de imagem com tecnologia de ponta para diagnósticos rápidos e confiáveis.",
    icon: <Search className="w-7 h-7" />,
  },
  {
    title: "Pet Shop com Curadoria Premium",
    desc: "Produtos selecionados de higiene, nutrição e acessórios para garantir a vitalidade do seu pet no dia a dia.",
    icon: <ShoppingBag className="w-7 h-7" />,
  },
  {
    title: "Bem-Estar e Estética Animal",
    desc: "Banho, tosa e tratamentos estéticos com profissionais dedicados ao conforto e beleza do seu companheiro.",
    icon: <Sparkles className="w-7 h-7" />,
  },
];

const Services = () => (
  <section id="servicos" className="section-padding surface-bg">
    <div className="container-content">
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">Cuidado Completo</h2>
        <p className="text-muted-foreground text-lg max-w-xl">
          Tudo o que seu pet precisa em um só lugar em Aldeia da Serra. Sem estresse, com carinho e precisão.
        </p>
      </div>

      <div className="space-y-5">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="bg-background p-6 md:p-8 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-5 md:gap-8 card-shadow-hover group"
          >
            <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
              {s.icon}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-foreground mb-1">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
            <a
              href="https://wa.me/551141920387"
              className="btn-secondary shrink-0 text-sm"
            >
              Conhecer Nossos Serviços
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
