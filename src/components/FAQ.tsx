import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "O que é o Manejo Gentil e como funciona?",
    a: "O Manejo Gentil é um conjunto de protocolos que desenvolvemos para reduzir ao máximo o estresse do seu pet durante consultas e procedimentos. Utilizamos técnicas de contenção respeitosa, ambientação com feromônios calmantes e respeitamos o ritmo do animal em cada etapa. O resultado é um pet mais tranquilo e uma experiência sem traumas.",
  },
  {
    q: "Preciso agendar consulta ou posso ir sem hora marcada?",
    a: "Recomendamos sempre o agendamento prévio via WhatsApp para garantir que seu pet será atendido com a atenção que merece, sem esperas desnecessárias. Em casos de urgência, entre em contato pelo (11) 41920-387 e faremos o possível para atendê-lo.",
  },
  {
    q: "Quais serviços veterinários vocês oferecem?",
    a: "Oferecemos consultas clínicas gerais e especializadas, vacinação, exames laboratoriais e de imagem, cirurgias, medicina preventiva, acompanhamento nutricional, banho e tosa, e um pet shop com produtos premium selecionados. Tudo em um só lugar.",
  },
  {
    q: "Os exames preventivos são realmente necessários?",
    a: "Sim! Exames preventivos (check-ups) permitem identificar doenças em estágio inicial, quando o tratamento é mais simples, eficaz e acessível. Recomendamos check-ups anuais para pets jovens e semestrais para pets acima de 7 anos. A prevenção é o melhor investimento na longevidade do seu companheiro.",
  },
  {
    q: "Qual o horário de funcionamento?",
    a: "Funcionamos de segunda a sexta, das 9h às 19h, e aos sábados, das 9h às 17h. Domingos e feriados não temos atendimento regular, mas em emergências entre em contato pelo WhatsApp.",
  },
  {
    q: "Os valores dos serviços são acessíveis?",
    a: "Nossos valores refletem a qualidade do atendimento personalizado, equipamentos de ponta e profissionais especializados. Trabalhamos com transparência — antes de qualquer procedimento, apresentamos um orçamento detalhado para sua aprovação. Entre em contato pelo WhatsApp para consultar valores específicos.",
  },
  {
    q: "Atendem animais de outras regiões além de Aldeia da Serra?",
    a: "Sim! Embora estejamos localizados em Aldeia da Serra, recebemos tutores de toda a região de Barueri, Santana de Parnaíba, Carapicuíba e arredores. Nossa localização é de fácil acesso pela Estrada de Aldeia.",
  },
];

const FAQ = () => (
  <section id="faq" className="section-padding surface-bg">
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
          Perguntas Frequentes
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Tire suas dúvidas sobre nossos serviços, funcionamento e diferenciais.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-background rounded-2xl px-6 card-shadow border-none"
            >
              <AccordionTrigger className="text-left font-bold text-foreground hover:text-primary hover:no-underline py-5 text-base">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>

      <div className="mt-10 text-center">
        <p className="text-muted-foreground mb-4">
          Ainda tem dúvidas? Fale diretamente com nossa equipe.
        </p>
        <a href="https://wa.me/551141920387" className="btn-primary inline-flex items-center gap-2 text-base">
          Tirar Dúvidas via WhatsApp
        </a>
      </div>
    </div>
  </section>
);

export default FAQ;
