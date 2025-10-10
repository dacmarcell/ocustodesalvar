import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { profiles } from "@/data/profiles";
import { ProfileKey } from "@/types/quiz";

interface ResultData {
  result: ProfileKey;
  scores: Record<string, number>;
  answers: any[];
}

export default function Results() {
  const [, setLocation] = useLocation();

  // Fallback to localStorage if no sessionId or server fetch fails
  let resultData: ResultData | null = null;
  // Try localStorage
  const stored = localStorage.getItem("quizResult");
  if (stored) {
    try {
      resultData = JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse stored quiz result:", e);
    }
  }

  const showEducation = () => {
    setLocation("/education");
  };

  const restartQuiz = () => {
    localStorage.removeItem("quizResult");
    setLocation("/");
  };

  if (!resultData) {
    return (
      <section className="min-h-screen bg-background py-16 px-6 flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
            Resultado não encontrado
          </h2>
          <p className="text-muted-foreground mb-6">
            Não conseguimos encontrar seus resultados. Que tal refazer o teste?
          </p>
          <Button onClick={restartQuiz}>Refazer o Teste</Button>
        </div>
      </section>
    );
  }

  const profile = profiles[resultData.result];

  return (
    <section className="min-h-screen bg-background py-16 px-6">
      <div className="max-w-4xl mx-auto fade-in">
        <div className="text-center mb-12">
          <h2
            className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4"
            data-testid="title-results"
          >
            Seu reflexo no espelho
          </h2>
          <p className="text-lg text-muted-foreground">
            Descubra seu perfil emocional
          </p>
        </div>

        {/* Result Card */}
        <Card className="shadow-xl mb-12" data-testid="result-card">
          <CardContent className="p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="text-7xl mb-6" data-testid="profile-emoji">
                {profile.emoji}
              </div>
              <h3
                className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4"
                data-testid="profile-title"
              >
                {profile.title}
              </h3>
              <p
                className="text-xl text-muted-foreground italic"
                data-testid="profile-description"
              >
                {profile.description}
              </p>
            </div>
            <div className="bg-muted rounded-xl p-8">
              <p
                className="text-lg text-foreground leading-relaxed"
                data-testid="profile-insight"
              >
                {profile.insight}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={showEducation}
            className="px-12 py-4 text-lg font-semibold"
            data-testid="button-learn-more"
          >
            Aprender sobre o Complexo do Salvador
          </Button>
          <Button
            onClick={restartQuiz}
            variant="outline"
            className="px-12 py-4 text-lg font-semibold"
            data-testid="button-restart-quiz"
          >
            Refazer o Teste
          </Button>
        </div>
      </div>
    </section>
  );
}
