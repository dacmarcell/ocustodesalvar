import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HelpCircle, Lightbulb, Scale } from "lucide-react";

export default function Education() {
  const [, setLocation] = useLocation();

  const showResources = () => {
    setLocation("/resources");
  };

  return (
    <section className="min-h-screen bg-background py-16 px-6">
      <div className="max-w-6xl mx-auto fade-in">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold gradient-text mb-4" data-testid="title-education">
            O Custo de Salvar
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Entenda o complexo do salvador e aprenda a ajudar sem se perder
          </p>
        </div>

        {/* Education Blocks */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Block 1: What is the Savior Complex */}
          <Card className="hover-lift" data-testid="education-block-what">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <HelpCircle className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
                O que é o Complexo do Salvador
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                O Complexo do Salvador é o impulso de ajudar os outros para sentir-se útil, amado ou em controle. 
                É quando a necessidade de "salvar" vem de um vazio interno, não da verdadeira compaixão.
              </p>
            </CardContent>
          </Card>

          {/* Block 2: Why it arises */}
          <Card className="hover-lift" data-testid="education-block-why">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                <Lightbulb className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
                Por que ele surge
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Geralmente tem origem em traumas, carência emocional ou necessidade de validação. 
                Muitas vezes, quem salva aprendeu cedo que só era amado quando era útil.
              </p>
            </CardContent>
          </Card>

          {/* Block 3: How to help without losing yourself */}
          <Card className="hover-lift" data-testid="education-block-how">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                <Scale className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
                Como ajudar sem se perder
              </h3>
              <div className="text-muted-foreground leading-relaxed space-y-3">
                <p>• Ofereça ajuda, mas respeite o tempo do outro</p>
                <p>• Cuidar de si não é egoísmo — é autocuidado</p>
                <p>• Você não é responsável pela salvação de ninguém</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button
            onClick={showResources}
            className="px-12 py-4 text-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
            data-testid="button-explore-resources"
          >
            Explorar Recursos
          </Button>
        </div>
      </div>
    </section>
  );
}
