import { useEffect } from 'react'
import { pararAudioDe, tocarAudio, useAudioTocando } from '../audio/reprodutorAudio'

/** Ondas de som do ícone, da mais próxima do alto-falante à mais distante. */
const ONDAS = ['M15.5 8.5a5 5 0 0 1 0 7', 'M18.5 5.5a9 9 0 0 1 0 13']

interface BotaoPronunciaProps {
  /** Termo em Tupi, usado no rótulo para leitores de tela. */
  termo: string
  /** Caminho do áudio em `public/`. Sem ele, o botão não aparece. */
  arquivo?: string
  className?: string
}

export function BotaoPronunciaComponente({ termo, arquivo, className = 'size-10' }: BotaoPronunciaProps) {
  const tocando = useAudioTocando(arquivo)

  // Se o botão sai da tela enquanto o seu áudio toca, o áudio para.
  useEffect(() => {
    return () => {
      if (arquivo) pararAudioDe(arquivo)
    }
  }, [arquivo])

  if (!arquivo) return null

  return (
    <button
      type="button"
      onClick={() => tocarAudio(arquivo)}
      aria-label={`Ouvir a pronúncia de ${termo}`}
      aria-pressed={tocando}
      className={`${className} focus-visible:outline-detalhe inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full align-middle transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
        tocando ? 'bg-detalhe text-fundo' : 'text-detalhe hover:bg-detalhe/10'
      }`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-3/5">
        <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
        <path d={ONDAS[0]} className={tocando ? 'motion-safe:animate-onda' : undefined} />
        <path
          d={ONDAS[1]}
          className={tocando ? 'motion-safe:animate-onda' : undefined}
          style={tocando ? { animationDelay: '0.2s' } : undefined}
        />
      </svg>
    </button>
  )
}
