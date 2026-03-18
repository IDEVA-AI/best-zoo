import { Instagram, Heart, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import insta1 from "@/assets/insta-1.jpg";
import insta2 from "@/assets/insta-2.jpg";
import insta3 from "@/assets/insta-3.jpg";
import insta4 from "@/assets/insta-4.jpg";
import insta5 from "@/assets/insta-5.jpg";
import insta6 from "@/assets/insta-6.jpg";

const INSTAGRAM_URL = "https://www.instagram.com/bestzoobrasil/";

const posts = [
  { img: insta1, likes: 124, comments: 18, caption: "Consulta com carinho e manejo gentil 🐾💙" },
  { img: insta2, likes: 98, comments: 12, caption: "Nosso paciente felino mais fotogênico 🐱✨" },
  { img: insta3, likes: 87, comments: 9, caption: "Produtos premium selecionados com curadoria 🛍️" },
  { img: insta4, likes: 215, comments: 34, caption: "Hora do banho sem estresse! 🛁🐶" },
  { img: insta5, likes: 156, comments: 22, caption: "Nossa equipe que faz a diferença 💪❤️" },
  { img: insta6, likes: 312, comments: 45, caption: "Quem resiste a essa carinha? 🥰" },
];

const InstagramFeed = () => (
  <section id="instagram" className="section-padding bg-background">
    <div className="container-content">
      <div className="text-center mb-12">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-secondary font-bold tracking-widest uppercase text-sm hover:opacity-80 transition-opacity"
        >
          <Instagram className="w-4 h-4" /> @bestzoobrasil
        </a>
        <h2 className="text-3xl md:text-4xl font-black text-foreground mt-3">
          Acompanhe Nosso Dia a Dia
        </h2>
        <p className="text-muted-foreground mt-2 max-w-lg mx-auto">
          Bastidores, dicas e muito amor pelos pets no nosso Instagram.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {posts.map((post, i) => (
          <motion.a
            key={i}
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="group relative aspect-square rounded-2xl overflow-hidden card-shadow-hover block"
          >
            <img
              src={post.img}
              alt={post.caption}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-colors duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-5 text-primary-foreground">
                <span className="flex items-center gap-1.5 font-bold text-sm">
                  <Heart className="w-5 h-5 fill-current" /> {post.likes}
                </span>
                <span className="flex items-center gap-1.5 font-bold text-sm">
                  <MessageCircle className="w-5 h-5 fill-current" /> {post.comments}
                </span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex items-center gap-2 text-base"
        >
          <Instagram className="w-5 h-5" /> Seguir no Instagram
        </a>
      </div>
    </div>
  </section>
);

export default InstagramFeed;
