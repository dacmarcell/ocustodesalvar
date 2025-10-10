import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { questions } from "@/data/questions";
import { QuizAnswer, QuizScores, ProfileKey } from "@/types/quiz";
import { useLocation } from "wouter";

interface QuizState {
  currentQuestion: number;
  answers: QuizAnswer[];
  scores: QuizScores;
}

export default function Quiz() {
  const [, setLocation] = useLocation();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestion: 0,
    answers: [],
    scores: {
      curador: 0,
      mediador: 0,
      martir: 0,
      equilibrado: 0,
    },
  });

  const currentQuestion = questions[quizState.currentQuestion];
  const progress = ((quizState.currentQuestion + 1) / questions.length) * 100;

  const selectAnswer = (optionIndex: number) => {
    setSelectedOption(optionIndex);
  };

  const nextQuestion = () => {
    if (selectedOption === null) return;

    const option = currentQuestion.options[selectedOption];
    const answer: QuizAnswer = {
      questionId: currentQuestion.id,
      optionIndex: selectedOption,
      profile: option.profile,
      score: option.score,
    };

    const newAnswers = [...quizState.answers];
    newAnswers[quizState.currentQuestion] = answer;

    const newScores = { ...quizState.scores };
    newScores[option.profile] += option.score;

    if (quizState.currentQuestion < questions.length - 1) {
      setQuizState({
        ...quizState,
        currentQuestion: quizState.currentQuestion + 1,
        answers: newAnswers,
        scores: newScores,
      });
      setSelectedOption(null);
    } else {
      // Quiz completed, calculate result
      let dominantProfile: ProfileKey = "equilibrado";
      let maxScore = 0;

      Object.entries(newScores).forEach(([profile, score]) => {
        if (score > maxScore) {
          maxScore = score;
          dominantProfile = profile as ProfileKey;
        }
      });

      // Store in localStorage as fallback
      localStorage.setItem(
        "quizResult",
        JSON.stringify({
          answers: newAnswers,
          result: dominantProfile,
          scores: newScores,
        })
      );

      setLocation("/results");
    }
  };

  const previousQuestion = () => {
    if (quizState.currentQuestion > 0) {
      setQuizState({
        ...quizState,
        currentQuestion: quizState.currentQuestion - 1,
      });
      setSelectedOption(null);
    }
  };

  // Reset selected option when question changes
  useEffect(() => {
    setSelectedOption(null);
  }, [quizState.currentQuestion]);

  return (
    <section className="min-h-screen bg-background py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-12" data-testid="progress-section">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium text-muted-foreground">
              Progresso
            </span>
            <span
              className="text-sm font-medium text-primary"
              data-testid="progress-text"
            >
              {quizState.currentQuestion + 1} de {questions.length}
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="progress-bar bg-primary h-2 rounded-full"
              style={{ width: `${progress}%` }}
              data-testid="progress-bar"
            />
          </div>
        </div>

        {/* Quiz Question */}
        <div className="fade-in" data-testid="quiz-container">
          <Card className="shadow-xl">
            <CardContent className="p-8 md:p-12">
              <h3
                className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8"
                data-testid={`question-${currentQuestion.id}`}
              >
                {currentQuestion.text}
              </h3>
              <div className="space-y-4">
                {currentQuestion.options.map((option, index) => (
                  <label
                    key={index}
                    className={`radio-option block p-4 border-2 rounded-xl transition-all cursor-pointer ${
                      selectedOption === index
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary hover:bg-muted"
                    }`}
                    data-testid={`option-${index}`}
                  >
                    <input
                      type="radio"
                      name="answer"
                      value={index}
                      checked={selectedOption === index}
                      onChange={() => selectAnswer(index)}
                      className="sr-only"
                    />
                    <div className="flex items-center p-2 rounded-lg">
                      <span className="text-base md:text-lg">
                        {option.text}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-12">
          {quizState.currentQuestion > 0 && (
            <Button
              onClick={previousQuestion}
              variant="outline"
              className="px-8 py-3"
              data-testid="button-previous"
            >
              Anterior
            </Button>
          )}
          <Button
            onClick={nextQuestion}
            disabled={selectedOption === null}
            className="px-8 py-3 ml-auto"
            data-testid="button-next"
          >
            {quizState.currentQuestion === questions.length - 1
              ? "Ver Resultado"
              : "Próxima"}
          </Button>
        </div>
      </div>
    </section>
  );
}
