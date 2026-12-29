import { palavrasDemonstracao } from '../conteudo/atividade'
import { BotaoPronunciaComponente } from './BotaoPronunciaComponente'
import { IconePalavraComponente } from './IconePalavraComponente'

interface ListaPalavrasProps {
  aoAvancar: () => void
}

export function ListaPalavrasComponente({ aoAvancar }: ListaPalavrasProps) {
  return (
    <>
      <p className="mt-4 text-pretty">
        Leia essas palavras em Tupi para prosseguir para as próximas atividades.
      </p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {palavrasDemonstracao.map(({ portugues, tupi, audio, curiosidade }) => (
          <li key={portugues} className="border-detalhe/25 flex flex-col justify-center rounded-2xl border-2 p-4">
            <div className="flex items-center gap-3">
              <IconePalavraComponente palavra={portugues} className="size-11 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-2xl leading-tight font-bold">{tupi}</p>
                <p className="text-lg leading-tight">{portugues}</p>
              </div>
              <BotaoPronunciaComponente termo={tupi} arquivo={audio} className="size-11" />
            </div>
            {curiosidade && <p className="mt-3 text-sm leading-snug">{curiosidade}</p>}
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
