interface MarcaProps {
  className?: string
}

/** Símbolo provisório: um balão de fala com círculos concêntricos, como no hero. */
export function MarcaComponente({ className }: MarcaProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <path
        d="M25 3a20 20 0 1 1-9.5 37.6L4 45l3.6-12.2A20 20 0 0 1 25 3z"
        className="fill-detalhe"
      />
      <circle cx="25" cy="23" r="11" strokeWidth="3.5" className="stroke-fundo" />
      <circle cx="25" cy="23" r="4" className="fill-fundo" />
    </svg>
  )
}
