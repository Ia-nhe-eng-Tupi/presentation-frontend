import { NOME_PROJETO } from '../conteudo/conteudo'
import { MarcaComponente } from './MarcaComponente'

export function RodapeComponente() {
  return (
    <footer className="text-detalhe mx-auto max-w-7xl px-5 sm:px-8">
      <div className="border-detalhe flex flex-col gap-4 border-t-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <MarcaComponente className="size-10" />
          <span className="text-xl font-bold">{NOME_PROJETO}</span>
        </div>
        <p className="text-lg">Projeto em construção, feito com os povos indígenas.</p>
      </div>
    </footer>
  )
}
