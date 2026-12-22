import type { Colaborador, Palavra, ParteNome } from '../interface/Conteudo'

export const NOME_PROJETO = "Ia-nhe'eng Tupi"

export const partesNome: ParteNome[] = [{ termo: "Ia-nhe'eng" }, { termo: 'Tupi' }]

export const primeirasPalavras: Palavra[] = [
  { portugues: 'água' },
  { portugues: 'sol' },
  { portugues: 'lua' },
  { portugues: 'casa' },
]

export const colaboradores: Colaborador[] = [
  {
    nome: 'Clara Padilha',
    papel: 'Indígena Potiguara e idealizadora do projeto',
    foto: '/images/clara.jpg',
    enquadramento: '50% 32%',
  },
  {
    nome: 'Peterson William',
    papel: 'Desenvolvedor',
    foto: '/images/peterson.jpeg',
    enquadramento: '50% 40%',
  },
]
