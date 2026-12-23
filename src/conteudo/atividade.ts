import type { FraseLacuna, Palavra } from '../interface/Conteudo'

/*
 * Termos em Tupi Antigo e curiosidades pesquisados em fontes públicas, AINDA NÃO
 * VALIDADOS pelos colaboradores do projeto. `fonte` não aparece na tela: serve para
 * a validação de grafia, tradução e curiosidade.
 */
const WIKCIONARIO = 'https://pt.wiktionary.org/wiki/'

export const palavrasDemonstracao: Palavra[] = [
  {
    portugues: 'água',
    tupi: 'y',
    curiosidade: 'A mesma palavra também significa "rio".',
    fonte: `${WIKCIONARIO}y`,
  },
  {
    portugues: 'sol',
    tupi: 'kûarasy',
    curiosidade: 'Tem ligação com o nome Guaraci.',
    fonte: 'https://pt.wikipedia.org/wiki/Guaraci',
  },
  {
    portugues: 'lua',
    tupi: 'îasy',
    curiosidade: 'O nome Jaci, da Lua, também designa o mês lunar.',
    fonte: 'https://pt.wikipedia.org/wiki/Jaci',
  },
  {
    portugues: 'casa',
    tupi: 'oka',
    curiosidade: '"Carioca" vem de kariîó + oka: casa do indígena carijó.',
    fonte: 'https://pt.wikipedia.org/wiki/Carioca',
  },
  {
    portugues: 'peixe',
    tupi: 'pirá',
    curiosidade: '"Piracema" junta pirá (peixe) e sema (saída): saída de peixe.',
    fonte: 'https://pt.wikipedia.org/wiki/Piracema',
  },
  {
    portugues: 'mato',
    tupi: "ka'a",
    curiosidade: "\"Caipora\" vem de ka'a (mato) + pora (habitante).",
    fonte: 'https://pt.wikipedia.org/wiki/Caipora',
  },
  {
    portugues: 'pedra',
    tupi: 'itá',
    curiosidade: '"Itaúna" junta itá (pedra) e una (preta): pedra preta.',
    fonte: 'https://pt.wikipedia.org/wiki/Itaúna',
  },
  {
    portugues: 'árvore',
    tupi: 'ybyrá',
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
