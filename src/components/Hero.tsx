import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";

const slides = [
  {
    title: "Garantimos a longevidade e vitalidade do seu pet.",
    sub: "Cuidado completo e sem estresse para tutores exigentes em Aldeia da Serra.",
    img: hero1,
  },
  {
    title: "Manejo gentil e diagnósticos precisos.",
    sub: "Integramos clínica veterinária e pet shop em um ambiente acolhedor e humanizado.",
    img: hero2,
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((s) => (s + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((s) => (s - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-[90vh] min-h-[600px] overflow-hidden pt-20 bg-foreground" aria-label="Banner principal">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/40 to-transparent z-10" />
          <img
            src={slides[current].img}
            alt={`Best Zoo - ${slides[current].title}`}
            className="w-full h-full object-cover"
            loading={current === 0 ? "eager" : "lazy"}
          />
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="container-content px-5 md:px-6 w-full">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="max-w-2xl"
              >
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-primary-foreground leading-[1.08] mb-6">
                  {slides[current].title}
                </h1>
                <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed max-w-xl">
                  {slides[current].sub}
                </p>
                <a href="https://wa.me/551141920387" className="btn-primary inline-flex items-center gap-2">
                  Agendar Consulta via WhatsApp
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation arrows */}
      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-background/20 backdrop-blur-sm text-primary-foreground hover:bg-background/40 transition-colors" aria-label="Slide anterior">
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-background/20 backdrop-blur-sm text-primary-foreground hover:bg-background/40 transition-colors" aria-label="Próximo slide">
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Ir para slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              current === i ? "w-8 bg-secondary" : "w-2 bg-primary-foreground/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
