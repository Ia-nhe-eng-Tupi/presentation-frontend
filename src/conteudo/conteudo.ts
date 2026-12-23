import type { Colaborador, ParteNome } from '../interface/Conteudo'

export const NOME_PROJETO = "Ia-nhe'eng Tupi"

export const partesNome: ParteNome[] = [{ termo: "Ia-nhe'eng" }, { termo: 'Tupi' }]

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
  {
    nome: 'Maiza',
    papel: 'Desenvolvedora',
    foto: '/images/maiza.jpeg',
    enquadramento: '60% 50%',
  },
]
