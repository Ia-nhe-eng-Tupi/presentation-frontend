import type { Colaborador } from '../interface/Conteudo'

export const NOME_PROJETO = "Ia-nhe'eng Tupi"

/** Gravação do nome completo do projeto, em `public/audios/`. */
export const AUDIO_NOME_PROJETO = '/audios/ia-nheeng-tupi.mp3'

/**
 * Gravações dos três termos que formam o nome, em `public/audios/`. Termo sem gravação
 * (valor ausente) não mostra o botão de pronúncia.
 */
export const audiosOrigemNome: Record<'Ia' | "Nhe'eng" | 'Tupi', string | undefined> = {
  Ia: '/audios/ia.mp3',
  "Nhe'eng": '/audios/nheeng.mp3',
  Tupi: '/audios/tupi.mp3',
}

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
