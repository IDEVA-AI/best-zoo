import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

const articles = [
  {
    img: blog1,
    category: "Saúde Bucal",
    title: "Saúde Dental do Seu Pet: Por Que Cuidar dos Dentes É Essencial",
    excerpt: "Problemas dentários podem causar dor, infecções e até doenças cardíacas. Saiba como prevenir e quando procurar ajuda profissional.",
    readTime: "4 min",
  },
  {
    img: blog2,
    category: "Nutrição",
    title: "Guia de Nutrição: Como Escolher a Melhor Alimentação Para o Seu Pet",
    excerpt: "A alimentação certa faz toda a diferença na longevidade e vitalidade do seu companheiro. Confira nossas recomendações.",
    readTime: "5 min",
  },
  {
    img: blog3,
    category: "Bem-Estar",
    title: "Exercícios e Atividades: Mantendo Seu Pet Saudável e Feliz",
    excerpt: "Descubra a quantidade ideal de exercícios para cada porte e idade, e atividades que estimulam corpo e mente.",
    readTime: "3 min",
  },
];

const BlogTips = () => (
  <section id="dicas" className="section-padding surface-bg">
    <div className="container-content">
      <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
        <div>
          <span className="text-secondary font-bold tracking-widest uppercase text-sm">Blog</span>
          <h2 className="text-3xl md:text-4xl font-black text-foreground mt-2">
            Dicas Para o Seu Pet
          </h2>
          <p className="text-muted-foreground mt-2 max-w-lg">
            Conteúdos exclusivos da nossa equipe para ajudar você a cuidar melhor do seu companheiro.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {articles.map((article, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="bg-background rounded-2xl overflow-hidden card-shadow-hover group"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={article.img}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-bold text-secondary uppercase tracking-wider">
                  {article.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" /> {article.readTime}
                </span>
              </div>
              <h3 className="font-bold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors">
                {article.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {article.excerpt}
              </p>
              <a
                href="https://wa.me/551141920387?text=Olá! Vi o artigo sobre " 
                className="inline-flex items-center gap-1 text-primary font-bold text-sm hover:gap-2 transition-all"
              >
                Ler mais <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default BlogTips;
