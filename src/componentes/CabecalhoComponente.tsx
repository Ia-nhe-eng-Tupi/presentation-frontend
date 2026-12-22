import { NOME_PROJETO } from '../conteudo/conteudo'
import { MarcaComponente } from './MarcaComponente'

export function CabecalhoComponente() {
  return (
    <header className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-5 sm:px-8">
      <MarcaComponente className="size-10" />
      <span className="text-detalhe text-xl font-bold">{NOME_PROJETO}</span>
    </header>
  )
}
