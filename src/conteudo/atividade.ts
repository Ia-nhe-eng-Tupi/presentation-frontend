import type { FraseLacuna, Palavra } from '../interface/Conteudo'

/*
 * Termos em Tupi Antigo e curiosidades pesquisados em fontes públicas e já validados
 * pelos colaboradores do projeto. As gravações de pronúncia são da nossa colaboradora,
 * com autorização de uso. `fonte` não aparece na tela: registra de onde veio cada termo.
 */
const WIKCIONARIO = 'https://pt.wiktionary.org/wiki/'

export const palavrasDemonstracao: Palavra[] = [
  {
    portugues: 'água',
    tupi: 'y',
    audio: '/audios/y.mp3',
    curiosidade: 'A mesma palavra também significa "rio".',
    fonte: `${WIKCIONARIO}y`,
  },
  {
    portugues: 'sol',
    tupi: 'kûarasy',
    audio: '/audios/kuarasy.mp3',
    fonte: 'https://pt.wikipedia.org/wiki/Guaraci',
  },
  {
    portugues: 'lua',
    tupi: 'îasy',
    audio: '/audios/iasy.mp3',
    curiosidade: 'O nome Jaci, da Lua, também designa o mês lunar.',
    fonte: 'https://pt.wikipedia.org/wiki/Jaci',
  },
  {
    portugues: 'casa',
    tupi: 'oka',
    audio: '/audios/oka.mp3',
    curiosidade: '"Carioca" vem de kariîó + oka: casa do indígena carijó.',
    fonte: 'https://pt.wikipedia.org/wiki/Carioca',
  },
  {
    portugues: 'peixe',
    tupi: 'pirá',
    audio: '/audios/pira.mp3',
    fonte: 'https://pt.wikipedia.org/wiki/Piracema',
  },
  {
    portugues: 'mata',
    tupi: "ka'a",
    audio: '/audios/kaa.mp3',
    curiosidade: "\"Caipora\" vem de ka'a (mata) + pora (habitante).",
    fonte: 'https://pt.wikipedia.org/wiki/Caipora',
  },
  {
    portugues: 'pedra',
    tupi: 'itá',
    audio: '/audios/ita.mp3',
    fonte: 'https://pt.wikipedia.org/wiki/Itaúna',
  },
  {
    portugues: 'árvore',
    tupi: 'ybyrá',
    audio: '/audios/ybyra.mp3',
    curiosidade: '"Ibirapuera" vem de ybyrá (árvore) + pûer (velho).',
    fonte: 'https://pt.wikipedia.org/wiki/Ibirapuera',
  },
]

/** As frases são em português; a lacuna recebe o termo em Tupi da `resposta`. */
export const frasesLacuna: FraseLacuna[] = [
  {
    antes: 'A',
    depois: 'está linda hoje.',
    resposta: 'lua',
    opcoes: ['água', 'lua', 'casa', 'pedra'],
  },
  {
    antes: 'Estou com sede, quero um copo de',
    depois: '.',
    resposta: 'água',
    opcoes: ['peixe', 'árvore', 'água', 'sol'],
  },
  {
    antes: 'O',
    depois: 'nasceu e o dia ficou claro.',
    resposta: 'sol',
    opcoes: ['sol', 'mata', 'água', 'casa'],
  },
  {
    antes: 'O pescador pegou um',
    depois: 'no rio.',
    resposta: 'peixe',
    opcoes: ['lua', 'pedra', 'árvore', 'peixe'],
  },
  {
    antes: 'Depois da aula, volto para',
    depois: '.',
    resposta: 'casa',
    opcoes: ['mata', 'casa', 'sol', 'peixe'],
  },
]
