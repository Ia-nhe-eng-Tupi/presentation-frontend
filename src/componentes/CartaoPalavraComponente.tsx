import type { Palavra } from '../interface/Conteudo'
import { MarcadorPendenteComponente } from './MarcadorPendenteComponente'

interface CartaoPalavraProps {
  palavra: Palavra
}

export function CartaoPalavraComponente({ palavra }: CartaoPalavraProps) {
  const { portugues, tupi } = palavra

  return (
    <li className="bg-detalhe text-fundo flex min-h-56 flex-col justify-between gap-8 rounded-2xl p-6">
      {tupi ? (
        <span className="text-4xl font-bold">{tupi}</span>
      ) : (
        <span>
          <MarcadorPendenteComponente descricao={`termo em Tupi para "${portugues}"`} />
        </span>
      )}
      <span className="text-2xl">{portugues}</span>
    </li>
  )
}
