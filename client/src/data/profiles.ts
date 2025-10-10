import { ProfileData, ProfileKey } from "../types/quiz";

export const profiles: Record<ProfileKey, ProfileData> = {
  curador: {
    title: "O Curador Ferido",
    emoji: "🩹",
    description: "Você tende a carregar o peso dos outros — mas cuidar de si também é uma forma de salvar o mundo.",
    insight: "Você aprendeu a curar os outros para evitar olhar para suas próprias feridas. Sua compaixão é genuína, mas está enraizada em uma necessidade de ser necessário. Lembre-se: você não precisa estar quebrado para ser amado. Começar a cuidar de si mesmo não é egoísmo, é o primeiro passo para uma ajuda verdadeiramente saudável.",
    color: "primary"
  },
  mediador: {
    title: "O Mediador",
    emoji: "⚖️",
    description: "Você busca equilíbrio entre ajudar e cuidar de si, mas ainda luta com seus próprios limites.",
    insight: "Você está no caminho do equilíbrio, mas ainda sente a pressão de manter todos felizes. Reconhece a importância do autocuidado, mas frequentemente cede às necessidades alheias. Seu desafio é fortalecer seus limites sem culpa. Lembre-se: você pode ser compassivo sem se sacrificar.",
    color: "secondary"
  },
  martir: {
    title: "O Mártir",
    emoji: "🕊️",
    description: "Você se sacrifica pelos outros, mas isso pode estar roubando sua própria felicidade.",
    insight: "Você acredita que seu valor está no quanto se sacrifica. Cada 'sim' para os outros é um 'não' para você mesmo. Esse padrão pode ter origem em aprender que amor é condicional ao seu sofrimento. Mas a verdade é: você merece amor mesmo quando não está se sacrificando. Começar a dizer 'não' pode ser libertador.",
    color: "accent"
  },
  equilibrado: {
    title: "O Equilibrado",
    emoji: "🌱",
    description: "Você consegue ajudar mantendo seus limites saudáveis e cuidando de si mesmo.",
    insight: "Você encontrou um equilíbrio saudável entre compaixão e autocuidado. Sabe quando ajudar e quando recuar. Compreende que respeitar seus limites não é egoísmo, mas sabedoria. Continue cultivando essa consciência e inspire outros a fazerem o mesmo. Seu exemplo mostra que é possível cuidar sem se perder.",
    color: "primary"
  }
};
