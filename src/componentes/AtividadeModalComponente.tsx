import { useEffect, useRef, useState } from 'react'
import { pararAudio } from '../audio/reprodutorAudio'
import { frasesLacuna } from '../conteudo/atividade'
import { ExercicioLacunaComponente } from './ExercicioLacunaComponente'
import { ListaPalavrasComponente } from './ListaPalavrasComponente'

interface AtividadeModalProps {
  aoFechar: () => void
}

/** Etapa 0 é a lista de palavras; de 1 em diante, uma frase por etapa; depois, o fim. */
export function AtividadeModalComponente({ aoFechar }: AtividadeModalProps) {
  const janela = useRef<HTMLDialogElement>(null)
  const [etapa, setEtapa] = useState(0)
  const frase = frasesLacuna[etapa - 1]
  const ultima = etapa === frasesLacuna.length

  useEffect(() => {
    if (!janela.current?.open) janela.current?.showModal()
  }, [])

  function avancar() {
    setEtapa((atual) => atual + 1)
    janela.current?.scrollTo?.({ top: 0 })
  }

  return (
    <dialog
      ref={janela}
      onClose={() => {
        pararAudio()
        aoFechar()
      }}
      aria-labelledby="atividade-titulo"
      className="bg-fundo text-detalhe backdrop:bg-detalhe/60 m-auto max-h-[90svh] w-[min(42rem,calc(100%-1.5rem))] overflow-y-auto rounded-3xl p-5 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <h3 id="atividade-titulo" className="text-2xl font-bold sm:text-3xl">
          Atividade inicial
        </h3>
        <button
          type="button"
          onClick={() => janela.current?.close()}
          className="border-detalhe cursor-pointer rounded-full border-2 px-4 py-1.5 font-semibold"
        >
          Fechar
        </button>
      </div>

      {etapa === 0 && <ListaPalavrasComponente aoAvancar={avancar} />}

      {frase && (
        <>
          <p className="mt-4 font-medium">
            Frase {etapa} de {frasesLacuna.length}
          </p>
          <ExercicioLacunaComponente
            key={etapa}
            frase={frase}
            rotuloAvancar={ultima ? 'Concluir' : 'Próxima frase'}
            aoAvancar={avancar}
          />
        </>
      )}

      {etapa > frasesLacuna.length && (
        <div className="mt-8">
          <p className="text-2xl leading-snug">Você completou a atividade inicial.</p>
          <button
            type="button"
            onClick={() => setEtapa(0)}
            className="bg-detalhe text-fundo mt-6 cursor-pointer rounded-full px-7 py-3 font-semibold"
          >
            Praticar de novo
          </button>
        </div>
      )}
    </dialog>
  )
}
