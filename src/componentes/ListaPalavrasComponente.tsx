import { palavrasDemonstracao } from '../conteudo/atividade'

interface ListaPalavrasProps {
  aoAvancar: () => void
}

export function ListaPalavrasComponente({ aoAvancar }: ListaPalavrasProps) {
  return (
    <>
      <p className="mt-4 text-pretty">
        Palavras em Tupi Antigo, <strong>ainda em validação</strong> pelos colaboradores do projeto.
      </p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {palavrasDemonstracao.map(({ portugues, tupi, origem, fonte }) => (
          <li key={portugues} className="border-detalhe/25 rounded-2xl border-2 p-4">
            <p className="text-2xl font-bold">{tupi}</p>
            <p className="text-lg">{portugues}</p>
            {origem && <p className="mt-2 text-sm leading-snug">{origem}</p>}
            <a
              href={fonte}
              target="_blank"
              rel="noreferrer"
              aria-label={`Fonte de ${tupi}`}
              className="mt-2 inline-block text-sm underline underline-offset-4"
            >
              Fonte
            </a>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={aoAvancar}
        className="bg-detalhe text-fundo mt-6 cursor-pointer rounded-full px-8 py-3 font-semibold"
      >
        Próximo
      </button>
    </>
  )
}
