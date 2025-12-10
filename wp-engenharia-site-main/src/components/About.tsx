import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const highlights = [
  "Mais de 20 anos de experiência no mercado",
  "Mais de 500 projetos entregues com sucesso",
  "Equipe técnica altamente qualificada",
  "Compromisso com prazos e qualidade",
  "Uso de materiais de primeira linha",
  "Garantia em todos os serviços",
];

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-hover">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Equipe de engenharia trabalhando"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-primary/20" />
            </div>
            
            {/* Stats card */}
            <div className="absolute -bottom-8 -right-8 bg-secondary text-secondary-foreground p-8 rounded-2xl shadow-lg hidden md:block">
              <div className="text-5xl font-heading font-bold mb-2">20+</div>
              <div className="text-sm uppercase tracking-wider opacity-90">Anos de Experiência</div>
            </div>
          </div>

          {/* Content side */}
          <div>
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm">Sobre Nós</span>
            <h2 className="section-title mt-2 text-left">
              Construindo Sonhos com Excelência
            </h2>
            
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              A WP Engenharia é uma empresa especializada em construção civil, 
              atuando há mais de duas décadas no mercado. Nossa missão é transformar 
              os sonhos de nossos clientes em realidade, entregando projetos de 
              alta qualidade com compromisso e profissionalismo.
            </p>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Contamos com uma equipe de profissionais altamente qualificados, 
              prontos para atender às mais diversas demandas do setor da construção 
              civil, desde projetos residenciais até grandes empreendimentos comerciais.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground text-sm">{item}</span>
                </div>
              ))}
            </div>

            <Button variant="secondary" size="lg" asChild>
              <a href="#contato">Fale Conosco</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
