import type { ReactNode } from 'react'

interface SecaoProps {
  id: string
  titulo: string
  children: ReactNode
}

/** Seção padrão da página: largura, espaçamento e título. */
export function SecaoComponente({ id, titulo, children }: SecaoProps) {
  const idTitulo = `${id}-titulo`

  return (
    <section
      id={id}
      aria-labelledby={idTitulo}
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24"
    >
      <h2
        id={idTitulo}
        className="text-secao max-w-3xl leading-[1.05] font-bold tracking-tight text-balance"
      >
        {titulo}
      </h2>
      {children}
    </section>
  )
}
