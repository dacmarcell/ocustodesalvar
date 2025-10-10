import { useLocation } from "wouter";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Welcome() {
  const [, setLocation] = useLocation();

  const startQuiz = () => {
    setLocation("/quiz");
  };

  return (
    <section className="min-h-screen gradient-bg flex items-center justify-center p-6">
      <div className="max-w-3xl mx-auto text-center fade-in">
        <div className="mb-8">
          <div className="icon-heart mx-auto mb-6" data-testid="heart-icon">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6" data-testid="title-main">
            Você tenta salvar o mundo?
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light italic max-w-2xl mx-auto mb-12" data-testid="subtitle-quote">
            "Às vezes, tentamos consertar os outros para não encarar o que está quebrado em nós."
          </p>
        </div>
        <Button 
          onClick={startQuiz}
          className="bg-white text-primary px-12 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105"
          data-testid="button-start-quiz"
        >
          Começar o teste
        </Button>
      </div>
    </section>
  );
}
