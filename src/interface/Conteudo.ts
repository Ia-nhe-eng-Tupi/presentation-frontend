export interface ParteNome {
  termo: string
  /** Ausente enquanto os colaboradores não validarem o significado. */
  significado?: string
}

export interface Palavra {
  portugues: string
  tupi: string
  /** Ligação com palavras ou nomes do dia a dia; ausente quando não há uma boa. */
  curiosidade?: string
  /** Endereço consultado, para a validação dos colaboradores. */
  fonte: string
}

export interface FraseLacuna {
  antes: string
  depois: string
  /** Valor de `portugues` da palavra que completa a frase. */
  resposta: string
  /** Valores de `portugues` das palavras oferecidas, incluindo a resposta. */
  opcoes: string[]
}

export interface Colaborador {
  nome: string
  papel: string
  /** Caminho da imagem em `public/`. Sem ela, aparece uma silhueta. */
  foto?: string
  /** Ponto da foto mantido visível no recorte (valor de `object-position`). */
  enquadramento?: string
}
