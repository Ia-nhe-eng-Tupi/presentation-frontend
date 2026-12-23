import { useRef, useState, type PointerEvent } from 'react'

interface PalavraArrastavelProps {
  texto: string
  selecionada: boolean
  /** Resultado da tentativa com esta palavra, se ela for a escolhida. */
  acertou: boolean
  /** Toque, clique ou teclado. */
  aoEscolher: () => void
  /** Fim de um arraste, com a posição do ponteiro na tela. */
  aoSoltar: (x: number, y: number) => void
}

/** Distância em pixels a partir da qual o gesto deixa de ser um toque. */
const LIMIAR_ARRASTE = 6

export function PalavraArrastavelComponente({
  texto,
  selecionada,
  acertou,
  aoEscolher,
  aoSoltar,
}: PalavraArrastavelProps) {
  const inicio = useRef<{ x: number; y: number } | null>(null)
  const arrastou = useRef(false)
  const [deslocamento, setDeslocamento] = useState<{ x: number; y: number } | null>(null)

  function iniciar(evento: PointerEvent<HTMLButtonElement>) {
    inicio.current = { x: evento.clientX, y: evento.clientY }
    arrastou.current = false
    evento.currentTarget.setPointerCapture?.(evento.pointerId)
  }

  function mover(evento: PointerEvent<HTMLButtonElement>) {
    if (!inicio.current) return

    const x = evento.clientX - inicio.current.x
    const y = evento.clientY - inicio.current.y

    if (Math.hypot(x, y) > LIMIAR_ARRASTE) arrastou.current = true
    if (arrastou.current) setDeslocamento({ x, y })
  }

  function encerrar() {
    inicio.current = null
    setDeslocamento(null)
  }

  function soltar(evento: PointerEvent<HTMLButtonElement>) {
    if (arrastou.current) aoSoltar(evento.clientX, evento.clientY)
    encerrar()
  }

  function clicar() {
    // O navegador dispara um clique depois do arraste; ele não deve escolher a palavra.
    if (arrastou.current) {
      arrastou.current = false
      return
    }
    aoEscolher()
  }

  const errada = selecionada && !acertou
  const cores = errada ? 'border-erro bg-erro text-fundo' : 'border-detalhe bg-fundo'
  // A palavra certa passa para a lacuna; o lugar dela fica reservado para as outras não se moverem.
  const encaixada = selecionada && acertou

  return (
    <button
      type="button"
      aria-pressed={selecionada}
      onPointerDown={iniciar}
      onPointerMove={mover}
      onPointerUp={soltar}
      onPointerCancel={encerrar}
      onClick={clicar}
      style={
        deslocamento
          ? { transform: `translate(${deslocamento.x}px, ${deslocamento.y}px)` }
          : undefined
      }
      className={`relative cursor-grab touch-none rounded-xl border-2 px-5 py-3 text-xl font-bold select-none active:cursor-grabbing ${cores} ${encaixada ? 'invisible' : ''} ${
        deslocamento ? 'z-10 shadow-lg' : 'transition-[translate,transform,background-color] duration-300 ease-out'
      }`}
    >
      {texto}
    </button>
  )
}
