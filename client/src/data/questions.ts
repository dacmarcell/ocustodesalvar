import { QuizQuestion } from "../types/quiz";

export const questions: QuizQuestion[] = [
  {
    id: 1,
    text: "Quando alguém está triste, você sente que precisa resolver o problema?",
    options: [
      { text: "Sempre - não consigo descansar até resolver", profile: "curador", score: 3 },
      { text: "Frequentemente - me sinto responsável", profile: "martir", score: 2 },
      { text: "Às vezes - depende da situação", profile: "mediador", score: 1 },
      { text: "Raramente - ofereço apoio, mas respeito o espaço", profile: "equilibrado", score: 0 }
    ]
  },
  {
    id: 2,
    text: "Você se sente culpado quando não consegue ajudar alguém?",
    options: [
      { text: "Muito culpado - como se tivesse falhado", profile: "martir", score: 3 },
      { text: "Culpado - fico pensando nisso por dias", profile: "curador", score: 2 },
      { text: "Um pouco - mas entendo meus limites", profile: "mediador", score: 1 },
      { text: "Não - reconheço que não posso ajudar todos", profile: "equilibrado", score: 0 }
    ]
  },
  {
    id: 3,
    text: "Você se sente mais útil quando é necessário?",
    options: [
      { text: "Sim - é quando me sinto mais vivo", profile: "curador", score: 3 },
      { text: "Geralmente - gosto de ser indispensável", profile: "martir", score: 2 },
      { text: "Às vezes - mas também me sinto útil em outros momentos", profile: "mediador", score: 1 },
      { text: "Não - meu valor não depende disso", profile: "equilibrado", score: 0 }
    ]
  },
  {
    id: 4,
    text: "Como você reage quando alguém rejeita sua ajuda?",
    options: [
      { text: "Fico magoado e insisto", profile: "martir", score: 3 },
      { text: "Fico confuso e questionando", profile: "curador", score: 2 },
      { text: "Aceito, mas com alguma frustração", profile: "mediador", score: 1 },
      { text: "Respeito a decisão sem problemas", profile: "equilibrado", score: 0 }
    ]
  },
  {
    id: 5,
    text: "Você tende a colocar as necessidades dos outros antes das suas?",
    options: [
      { text: "Sempre - minhas necessidades vêm por último", profile: "martir", score: 3 },
      { text: "Quase sempre - raramente penso em mim", profile: "curador", score: 2 },
      { text: "Às vezes - tento equilibrar", profile: "mediador", score: 1 },
      { text: "Raramente - cuido de mim primeiro", profile: "equilibrado", score: 0 }
    ]
  },
  {
    id: 6,
    text: "Como você se sente quando não há ninguém precisando de você?",
    options: [
      { text: "Vazio e sem propósito", profile: "curador", score: 3 },
      { text: "Ansioso e inquieto", profile: "martir", score: 2 },
      { text: "Um pouco perdido, mas consigo lidar", profile: "mediador", score: 1 },
      { text: "Bem - aproveito para cuidar de mim", profile: "equilibrado", score: 0 }
    ]
  },
  {
    id: 7,
    text: "Você acredita que pode mudar as pessoas?",
    options: [
      { text: "Sim - com esforço suficiente", profile: "curador", score: 3 },
      { text: "Sim - se eu me sacrificar o bastante", profile: "martir", score: 2 },
      { text: "Talvez - em algumas situações", profile: "mediador", score: 1 },
      { text: "Não - cada um tem seu tempo", profile: "equilibrado", score: 0 }
    ]
  },
  {
    id: 8,
    text: "Você se sente atraído por pessoas com problemas?",
    options: [
      { text: "Sempre - quero salvá-las", profile: "curador", score: 3 },
      { text: "Frequentemente - sinto que posso ajudar", profile: "martir", score: 2 },
      { text: "Às vezes - mas não é determinante", profile: "mediador", score: 1 },
      { text: "Não - busco relações equilibradas", profile: "equilibrado", score: 0 }
    ]
  },
  {
    id: 9,
    text: "Como você lida com seus próprios problemas?",
    options: [
      { text: "Ignoro - foco nos problemas dos outros", profile: "curador", score: 3 },
      { text: "Minimizo - não são tão importantes", profile: "martir", score: 2 },
      { text: "Tento resolver sozinho, mas peço ajuda se precisar", profile: "mediador", score: 1 },
      { text: "Cuido deles com atenção e busco apoio quando necessário", profile: "equilibrado", score: 0 }
    ]
  },
  {
    id: 10,
    text: "Você estabelece limites saudáveis nos relacionamentos?",
    options: [
      { text: "Não - sinto que devo estar sempre disponível", profile: "martir", score: 3 },
      { text: "Raramente - tenho dificuldade em dizer não", profile: "curador", score: 2 },
      { text: "Às vezes - ainda estou aprendendo", profile: "mediador", score: 1 },
      { text: "Sim - sei quando e como dizer não", profile: "equilibrado", score: 0 }
    ]
  }
];
