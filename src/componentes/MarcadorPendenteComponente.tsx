interface MarcadorPendenteProps {
  descricao: string
}

/** Mostra que falta um conteúdo ainda não validado pelos colaboradores. */
export function MarcadorPendenteComponente({ descricao }: MarcadorPendenteProps) {
  return (
    <span className="inline-block rounded-md border-2 border-dashed border-current px-3 py-1.5 text-base font-medium">
      [PENDENTE: {descricao}]
    </span>
  )
}
