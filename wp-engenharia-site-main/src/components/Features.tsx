import { Users, Award, Lightbulb, Headphones, Shield, Clock } from "lucide-react";

const features = [
  {
    icon: Headphones,
    title: "Atendimento Personalizado",
    description: "Cada projeto é único. Oferecemos consultoria especializada para entender suas necessidades e criar soluções sob medida.",
  },
  {
    icon: Award,
    title: "Profissionais Qualificados",
    description: "Nossa equipe é formada por engenheiros e técnicos altamente capacitados, com vasta experiência no mercado.",
  },
  {
    icon: Lightbulb,
    title: "Tecnologia de Ponta",
    description: "Utilizamos as mais modernas tecnologias e métodos construtivos para garantir eficiência e qualidade.",
  },
  {
    icon: Shield,
    title: "Segurança Garantida",
    description: "Seguimos rigorosos padrões de segurança em todas as etapas da obra, protegendo trabalhadores e patrimônio.",
  },
  {
    icon: Clock,
    title: "Pontualidade",
    description: "Cumprimos prazos com rigor. Nosso planejamento garante que sua obra seja entregue no tempo combinado.",
  },
  {
    icon: Users,
    title: "Transparência Total",
    description: "Mantemos você informado sobre cada etapa do projeto, com relatórios periódicos e comunicação constante.",
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm">Por que nos escolher</span>
          <h2 className="section-title mt-2">Nossos Diferenciais</h2>
          <p className="section-subtitle">
            Compromisso, qualidade e inovação em cada projeto que realizamos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="feature-card text-center group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="icon-box mx-auto mb-6 group-hover:bg-secondary group-hover:text-secondary-foreground">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
