import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import team4 from "@/assets/team-4.jpg";

const members = [
  {
    name: "Dra. Fernanda Lopes",
    role: "Diretora Clínica — CRMV-SP",
    specialty: "Clínica Geral e Medicina Preventiva",
    img: team1,
  },
  {
    name: "Dr. Rafael Mendes",
    role: "Médico Veterinário — CRMV-SP",
    specialty: "Cirurgia e Diagnóstico por Imagem",
    img: team2,
  },
  {
    name: "Camila Rocha",
    role: "Auxiliar Veterinária",
    specialty: "Manejo Gentil e Bem-Estar Animal",
    img: team3,
  },
  {
    name: "Dr. Carlos Eduardo",
    role: "Médico Veterinário — CRMV-SP",
    specialty: "Dermatologia e Nutrição Animal",
    img: team4,
  },
];

const TeamGallery = () => (
  <section id="equipe" className="section-padding bg-background">
    <div className="container-content">
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
          Nossa Equipe
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Profissionais apaixonados pelo que fazem, dedicados ao bem-estar do seu pet.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
        {members.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="group text-center"
          >
            <div className="relative rounded-2xl overflow-hidden card-shadow-hover aspect-square mb-4">
              <img
                src={m.img}
                alt={m.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-primary-foreground text-xs font-medium">{m.specialty}</p>
              </div>
            </div>
            <h3 className="font-bold text-foreground text-sm md:text-base">{m.name}</h3>
            <p className="text-muted-foreground text-xs md:text-sm">{m.role}</p>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-10">
        <a
          href="https://www.instagram.com/bestzoobrasil/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:underline"
        >
          <Instagram className="w-4 h-4" /> Conheça mais da equipe no Instagram
        </a>
      </div>
    </div>
  </section>
);

export default TeamGallery;
