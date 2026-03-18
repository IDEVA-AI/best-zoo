import { MapPin, Clock, Phone } from "lucide-react";

const LocationMap = () => (
  <section id="localizacao" className="section-padding bg-background">
    <div className="container-content">
      <div className="grid md:grid-cols-2 gap-10 items-stretch">
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
            Onde Estamos
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Estamos localizados no coração de Aldeia da Serra, com fácil acesso para moradores de Barueri, Santana de Parnaíba e região.
          </p>

          <div className="space-y-5">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm">Endereço</h4>
                <p className="text-muted-foreground text-sm">Av. dos Patos, 103 - Aldeia da Serra, Barueri - SP, 06429-120</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm">Horário</h4>
                <p className="text-muted-foreground text-sm">Segunda a Sexta: 9h às 19h</p>
                <p className="text-muted-foreground text-sm">Sábado: 9h às 17h</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm">Telefone</h4>
                <a href="https://wa.me/551141920387" className="text-primary font-medium text-sm hover:underline">(11) 41920-387</a>
              </div>
            </div>
          </div>

          <a
            href="https://www.google.com/maps/dir//Av.+dos+Patos,+103+-+Aldeia+da+Serra,+Barueri+-+SP,+06429-120"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2 mt-8 self-start"
          >
            <MapPin className="w-4 h-4" /> Como Chegar
          </a>
        </div>

        <div className="rounded-2xl overflow-hidden card-shadow min-h-[350px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.5!2d-46.86!3d-23.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zQXYuIGRvcyBQYXRvcywgMTAzIC0gQWxkZWlhIGRhIFNlcnJhLCBCYXJ1ZXJpIC0gU1A!5e0!3m2!1spt-BR!2sbr!4v1700000000000"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: 350 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização Best Zoo - Aldeia da Serra"
          />
        </div>
      </div>
    </div>
  </section>
);

export default LocationMap;
