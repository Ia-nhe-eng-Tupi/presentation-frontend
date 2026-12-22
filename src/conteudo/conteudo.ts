import type { Colaborador, Palavra, ParteNome, PilarProjeto } from '../interface/Conteudo'

export const NOME_PROJETO = "Ia-nhe'eng Tupi"

export const partesNome: ParteNome[] = [{ termo: "Ia-nhe'eng" }, { termo: 'Tupi' }]

export const pilaresProjeto: PilarProjeto[] = [
  {
    titulo: 'Um tema por módulo',
    descricao: 'O módulo de saudações, por exemplo, ensina a cumprimentar em Tupi.',
  },
  {
    titulo: 'Atividades para praticar',
    descricao: 'Cada módulo terá exercícios sobre o que acabou de ser ensinado.',
  },
  {
    titulo: 'Feito com os povos indígenas',
    descricao: 'O conteúdo em Tupi só entra depois de validado por quem colabora com o projeto.',
  },
]

export const primeirasPalavras: Palavra[] = [
  { portugues: 'água' },
  { portugues: 'sol' },
  { portugues: 'lua' },
  { portugues: 'casa' },
]

export const colaboradores: Colaborador[] = [
  { nome: 'Clara Padilha', papel: 'Indígena Potiguara e idealizadora do projeto' },
  { nome: 'Peterson William', papel: 'Desenvolvedor' },
]
