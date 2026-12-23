import { useRef, useState } from 'react'
import { palavrasDemonstracao } from '../conteudo/atividade'
import type { FraseLacuna } from '../interface/Conteudo'
import { PalavraArrastavelComponente } from './PalavraArrastavelComponente'

interface ExercicioLacunaProps {
  frase: FraseLacuna
  rotuloAvancar: string
  aoAvancar: () => void
}

/** Folga em pixels em volta da lacuna, para facilitar soltar com o dedo. */
const FOLGA = 24

export function ExercicioLacunaComponente({
  frase,
  rotuloAvancar,
  aoAvancar,
}: ExercicioLacunaProps) {
  const lacuna = useRef<HTMLSpanElement>(null)
  const [escolha, setEscolha] = useState<string | null>(null)

  const { antes, depois, resposta, opcoes } = frase
  const palavras = palavrasDemonstracao.filter(({ portugues }) => opcoes.includes(portugues))
  const correta = escolha === resposta
  const preenchida = palavras.find(({ portugues }) => portugues === escolha)?.tupi

  function escolher(portugues: string) {
    if (correta) return
    setEscolha(portugues)
  }

  function soltar(portugues: string, x: number, y: number) {
    const area = lacuna.current?.getBoundingClientRect()
    if (!area) return

    const dentro =
      x >= area.left - FOLGA &&
      x <= area.right + FOLGA &&
      y >= area.top - FOLGA &&
      y <= area.bottom + FOLGA

    if (dentro) escolher(portugues)
  }

  return (
    <div className="mt-3">
      <p className="text-2xl leading-loose sm:text-3xl sm:leading-loose">
        {antes}{' '}
        <span
          ref={lacuna}
          data-testid="lacuna"
          className={`inline-block text-center ${correta ? '' : 'border-detalhe min-w-32 border-b-4'}`}
        >
          {correta ? (
            <span className="border-acerto bg-acerto text-fundo inline-block rounded-xl border-2 px-5 py-2 align-middle text-xl leading-normal font-bold">
              {preenchida}
            </span>
          ) : (
            <span className="sr-only">lacuna</span>
          )}
        </span>
        {depois === '.' ? '' : ' '}
        {depois} <span className="text-lg">({resposta})</span>
      </p>

      <p className="mt-4">Arraste a palavra até a lacuna, ou toque nela.</p>
      <div className="mt-3 flex flex-wrap gap-3">
        {palavras.map(({ portugues, tupi }) => (
          <PalavraArrastavelComponente
            key={portugues}
            texto={tupi}
            selecionada={escolha === portugues}
            acertou={correta}
            aoEscolher={() => escolher(portugues)}
            aoSoltar={(x, y) => soltar(portugues, x, y)}
          />
        ))}
      </div>

      {/* No acerto a caixa verde já mostra o resultado; o texto fica só para leitores de tela. */}
      <p
        role="status"
        className={correta ? 'sr-only' : 'text-erro mt-5 min-h-7 text-lg font-semibold'}
      >
        {escolha && (correta ? 'A palavra encaixou.' : '✗ Ainda não. Tente outra palavra.')}
      </p>

      {correta && (
        <button
          type="button"
          onClick={aoAvancar}
          className="bg-detalhe text-fundo mt-6 cursor-pointer rounded-full px-8 py-3 font-semibold"
        >
          {rotuloAvancar}
        </button>
      )}
    </div>
  )
}
