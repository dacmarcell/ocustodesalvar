import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Resources() {
  const [, setLocation] = useLocation();

  const restartQuiz = () => {
    localStorage.removeItem('quizResult');
    setLocation("/");
  };

  return (
    <section className="min-h-screen gradient-bg py-16 px-6">
      <div className="max-w-5xl mx-auto fade-in">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6" data-testid="title-resources">
            Salve-se também
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Recursos para sua jornada de autoconhecimento e cuidado
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {/* Books */}
          <Card className="glassmorphism hover-lift" data-testid="resource-books">
            <CardContent className="p-8">
              <h3 className="font-serif text-2xl font-bold text-white mb-4">📚 Livros Recomendados</h3>
              <ul className="space-y-3 text-white/90">
                <li>"Co-Dependent No More" - Melody Beattie</li>
                <li>"The Disease to Please" - Harriet Braiker</li>
                <li>"Boundaries" - Henry Cloud & John Townsend</li>
              </ul>
            </CardContent>
          </Card>

          {/* Podcasts */}
          <Card className="glassmorphism hover-lift" data-testid="resource-podcasts">
            <CardContent className="p-8">
              <h3 className="font-serif text-2xl font-bold text-white mb-4">🎧 Podcasts</h3>
              <ul className="space-y-3 text-white/90">
                <li>"The Overwhelmed Brain" - Paul Colaianni</li>
                <li>"Where Should We Begin?" - Esther Perel</li>
                <li>"Unlocking Us" - Brené Brown</li>
              </ul>
            </CardContent>
          </Card>

          {/* Online Therapy */}
          <Card className="glassmorphism hover-lift" data-testid="resource-therapy">
            <CardContent className="p-8">
              <h3 className="font-serif text-2xl font-bold text-white mb-4">💭 Terapia Online</h3>
              <ul className="space-y-3 text-white/90">
                <li>BetterHelp - Terapia online acessível</li>
                <li>Zenklub - Psicólogos brasileiros</li>
                <li>Vittude - Plataforma de saúde mental</li>
              </ul>
            </CardContent>
          </Card>

          {/* Daily Practices */}
          <Card className="glassmorphism hover-lift" data-testid="resource-practices">
            <CardContent className="p-8">
              <h3 className="font-serif text-2xl font-bold text-white mb-4">🌱 Práticas Diárias</h3>
              <ul className="space-y-3 text-white/90">
                <li>Meditação guiada (Headspace, Calm)</li>
                <li>Diário de gratidão e autocuidado</li>
                <li>Exercícios de estabelecimento de limites</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Final Message */}
        <Card className="glassmorphism text-center" data-testid="final-message">
          <CardContent className="p-12">
            <p className="font-serif text-2xl md:text-3xl text-white italic mb-6">
              "Salvar o outro é bonito. Mas aprender a salvar-se é libertador."
            </p>
            <Button
              onClick={restartQuiz}
              className="bg-white text-primary px-10 py-3 rounded-full text-lg font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105"
              data-testid="button-restart-final"
            >
              Refazer o Teste
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
