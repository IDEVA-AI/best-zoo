import { motion } from "framer-motion";
import { HeartPulse, ShieldCheck, Check } from "lucide-react";

const milestones = [
  {
    year: "Fundação",
    text: "Nascemos em Aldeia da Serra com o propósito de humanizar o cuidado animal. Desde o primeiro dia, nossa missão foi criar um espaço onde pets e tutores se sentissem em casa.",
    icon: <HeartPulse className="w-4 h-4" />,
  },
  {
    year: "Manejo Gentil",
    text: "Implementamos protocolos exclusivos de redução de estresse clínico. Cada procedimento é pensado para respeitar o ritmo e o conforto do animal.",
    icon: <ShieldCheck className="w-4 h-4" />,
  },
  {
    year: "Referência Regional",
    text: "Hoje somos referência em medicina preventiva e bem-estar integral em Aldeia da Serra e região de Barueri, com centenas de tutores satisfeitos.",
    icon: <Check className="w-4 h-4" />,
  },
];

const AboutTimeline = () => (
  <section id="sobre" className="section-padding bg-background">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">Nossa Jornada</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
          Promovemos a longevidade animal através do respeito e da integração entre prevenção e cuidado diário.
        </p>
      </div>

      <div className="relative ml-4 md:ml-0">
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-border" />

        {milestones.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className={`relative mb-12 pl-10 md:pl-0 md:w-1/2 ${
              i % 2 === 0 ? "md:pr-12 md:text-right md:ml-0" : "md:pl-12 md:ml-auto"
            }`}
          >
            <div
              className={`absolute top-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg left-[-12px] md:left-auto ${
                i % 2 === 0 ? "md:right-[-16px]" : "md:left-[-16px]"
              }`}
            >
              {m.icon}
            </div>
            <h3 className="text-xl font-black text-primary mb-2">{m.year}</h3>
            <p className="text-muted-foreground leading-relaxed">{m.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutTimeline;
