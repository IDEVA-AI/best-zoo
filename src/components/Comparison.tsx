import { Check, X } from "lucide-react";

const rows: [string, boolean, boolean][] = [
  ["Manejo Gentil (Sem Estresse)", true, false],
  ["Ambiente Acolhedor e Humanizado", true, false],
  ["Diagnósticos de Alta Precisão", true, true],
  ["Integração Clínica + Pet Shop", true, false],
  ["Foco em Longevidade Preventiva", true, false],
  ["Atendimento Personalizado", true, false],
];

const Comparison = () => (
  <section id="diferenciais" className="section-padding bg-background">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-black text-center text-foreground mb-4">
        Por que escolher a Best Zoo?
      </h2>
      <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
        Seu pet merece mais do que o atendimento tradicional. Veja como nos diferenciamos.
      </p>

      <div className="surface-bg rounded-3xl overflow-hidden card-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[500px]">
            <thead>
              <tr className="border-b border-border">
                <th className="p-5 md:p-6 font-bold text-foreground">Diferencial</th>
                <th className="p-5 md:p-6 font-bold text-primary">Best Zoo</th>
                <th className="p-5 md:p-6 font-bold text-muted-foreground">Clínicas Comuns</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map(([label, best, other], i) => (
                <tr key={i} className="hover:bg-background transition-colors">
                  <td className="p-5 md:p-6 text-foreground font-medium text-sm md:text-base">{label}</td>
                  <td className="p-5 md:p-6 text-primary">
                    <Check className="w-5 h-5" aria-label="Sim" />
                  </td>
                  <td className="p-5 md:p-6 text-muted-foreground/40">
                    {other ? <Check className="w-5 h-5" aria-label="Sim" /> : <X className="w-5 h-5" aria-label="Não" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
);

export default Comparison;
