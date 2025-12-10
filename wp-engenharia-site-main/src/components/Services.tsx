import { Building2, Home, Ruler, HardHat, Wrench, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Building2,
    title: "Construção Comercial",
    description: "Executamos projetos comerciais de todos os portes, desde lojas até grandes centros empresariais.",
  },
  {
    icon: Home,
    title: "Construção Residencial",
    description: "Construímos a casa dos seus sonhos com qualidade, conforto e acabamento impecável.",
  },
  {
    icon: Ruler,
    title: "Projetos Arquitetônicos",
    description: "Desenvolvemos projetos personalizados que unem funcionalidade, estética e economia.",
  },
  {
    icon: HardHat,
    title: "Gerenciamento de Obras",
    description: "Coordenamos todas as etapas da sua obra, garantindo qualidade e cumprimento de prazos.",
  },
  {
    icon: Wrench,
    title: "Reformas e Manutenção",
    description: "Realizamos reformas completas e manutenções preventivas e corretivas em edificações.",
  },
  {
    icon: FileCheck,
    title: "Laudos e Vistorias",
    description: "Emitimos laudos técnicos e realizamos vistorias para garantir a segurança da sua edificação.",
  },
];

const Services = () => {
  return (
    <section id="servicos" className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm">O que fazemos</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mt-2 mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            Oferecemos soluções completas em engenharia civil para atender todas as suas necessidades.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="p-8 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm hover:bg-primary-foreground/10 transition-all duration-300 group hover:-translate-y-2"
            >
              <div className="w-16 h-16 rounded-xl bg-secondary/20 flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors">
                <service.icon className="w-8 h-8 text-secondary group-hover:text-secondary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-3">
                {service.title}
              </h3>
              <p className="text-primary-foreground/70 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="xl" asChild>
            <a href="#contato">Solicite um Orçamento</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
