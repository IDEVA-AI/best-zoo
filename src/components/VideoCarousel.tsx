import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { motion } from "framer-motion";

const videos = [
  {
    id: "Zz4rYyfaXec",
    title: "OH MY CHEF | Alimentação Natural para seu Pet",
  },
  {
    id: "iYjvupKRBcY",
    title: "Dica de Banho Medicinal para seu Pet | com dra. Renata Dourado",
  },
  {
    id: "8jqelmYKPp0",
    title: "DICA LINHA LIVELONG | com dra. Renata Dourado",
  },
  {
    id: "lGiMGAbz4_c",
    title: "Limpeza de Tártaro do seu PET | com dra. Renata Dourado",
  },
  {
    id: "YNBkI7zETNQ",
    title: "ALIMENTAÇÃO NATURAL PARA SEU PET",
  },
  {
    id: "2e_fDQ4av8Q",
    title: "GRATA SURPRESA | BEST ZOO",
  },
];

const YOUTUBE_CHANNEL_URL =
  "https://www.youtube.com/channel/UCCj0tHFEHscvxAY3wS2_hXw";

const VideoCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 340;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section id="videos" className="section-padding surface-bg">
      <div className="container-content">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <span className="text-secondary font-bold tracking-widest uppercase text-sm">
              YouTube
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-foreground mt-2">
              Nossos Vídeos
            </h2>
            <p className="text-muted-foreground mt-2 max-w-lg">
              Acompanhe dicas, bastidores e conteúdos exclusivos sobre o cuidado
              do seu pet.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Vídeos anteriores"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Próximos vídeos"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {videos.map((video, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="min-w-[300px] md:min-w-[320px] snap-start"
            >
              <div className="rounded-2xl overflow-hidden card-shadow-hover bg-background">
                <div className="relative aspect-video">
                  {activeVideo === `${video.id}-${i}` ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      loading="lazy"
                    />
                  ) : (
                    <button
                      onClick={() => setActiveVideo(`${video.id}-${i}`)}
                      className="w-full h-full relative group cursor-pointer"
                      aria-label={`Reproduzir: ${video.title}`}
                    >
                      <img
                        src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                        alt={video.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors flex items-center justify-center">
                        <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="w-6 h-6 text-primary-foreground ml-0.5" />
                        </div>
                      </div>
                    </button>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-foreground text-sm leading-snug line-clamp-2">
                    {video.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
          >
            Ver todos os vídeos no YouTube
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default VideoCarousel;
