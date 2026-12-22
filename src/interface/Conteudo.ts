export interface ParteNome {
  termo: string
  /** Ausente enquanto os colaboradores não validarem o significado. */
  significado?: string
}

export interface Palavra {
  portugues: string
  /** Ausente enquanto os colaboradores não validarem o termo. */
  tupi?: string
}

export interface PilarProjeto {
  titulo: string
  descricao: string
}

export interface Colaborador {
  nome: string
  papel: string
  /** Caminho da imagem em `public/`. Sem ela, aparece uma silhueta. */
  foto?: string
}
