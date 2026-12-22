interface TrilhaModulosProps {
  className?: string
}

/** Ilustração da seção do projeto: um caminho de módulos que começa em saudações. */
export function TrilhaModulosComponente({ className }: TrilhaModulosProps) {
  return (
    <svg viewBox="0 0 360 420" fill="none" aria-hidden="true" className={className}>
      <path
        d="M90 70C250 70 310 120 270 190S60 240 90 320s130 50 180 40"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="2 18"
        className="stroke-texto"
      />
      <circle cx="90" cy="70" r="58" className="fill-detalhe" />
      <path d="M62 52h56v32H86l-18 16 4-16H62z" className="fill-fundo" />
      <circle cx="270" cy="190" r="44" strokeWidth="6" className="fill-fundo stroke-detalhe" />
      <circle cx="270" cy="190" r="16" className="fill-texto" />
      <circle cx="90" cy="320" r="44" strokeWidth="6" className="fill-fundo stroke-texto" />
      <circle cx="90" cy="320" r="16" className="fill-texto" />
      <circle cx="286" cy="360" r="30" className="fill-texto" />
      <text x="90" y="158" textAnchor="middle" className="fill-detalhe text-2xl font-bold">
        Saudações
      </text>
    </svg>
  )
}
