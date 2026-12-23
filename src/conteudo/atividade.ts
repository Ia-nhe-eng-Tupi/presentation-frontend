import type { FraseLacuna, Palavra } from '../interface/Conteudo'

/*
 * Termos em Tupi Antigo pesquisados em fontes públicas, AINDA NÃO VALIDADOS
 * pelos colaboradores do projeto. Ao validar, confira grafia, tradução e origem.
 */
const WIKCIONARIO = 'https://pt.wiktionary.org/wiki/'

export const palavrasDemonstracao: Palavra[] = [
  { portugues: 'água', tupi: 'y', fonte: `${WIKCIONARIO}y` },
  { portugues: 'sol', tupi: 'kûarasy', fonte: `${WIKCIONARIO}kûarasy` },
  { portugues: 'lua', tupi: 'îasy', fonte: `${WIKCIONARIO}îasy` },
  {
    portugues: 'casa',
    tupi: 'oka',
    origem: 'Está na palavra "carioca".',
    fonte: `${WIKCIONARIO}oka`,
  },
  { portugues: 'peixe', tupi: 'pirá', fonte: `${WIKCIONARIO}pirá` },
  {
    portugues: 'mato',
    tupi: "ka'a",
    origem: 'Está na palavra "caipira".',
    fonte: `${WIKCIONARIO}ka'a`,
  },
  {
    portugues: 'pedra',
    tupi: 'itá',
    origem: 'Itaúna: itá (pedra) + una (preta).',
    fonte: 'https://pt.wikipedia.org/wiki/Itaúna',
  },
  {
    portugues: 'árvore',
    tupi: 'ybyrá',
    origem: 'Ibirapuera: ybyrá (árvore) + pûer (velho).',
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
    opcoes: ['sol', 'mato', 'água', 'casa'],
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
    opcoes: ['mato', 'casa', 'sol', 'peixe'],
  },
]
