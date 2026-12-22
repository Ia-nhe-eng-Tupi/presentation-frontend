interface OndasVozProps {
  className?: string
}

const RAIOS = [190, 290, 390, 490, 590]

/** Ilustração do hero: círculos concêntricos, como ondas de voz, saindo do canto inferior direito. */
export function OndasVozComponente({ className }: OndasVozProps) {
  return (
    <svg viewBox="0 0 620 620" fill="none" aria-hidden="true" className={className}>
      <circle cx="620" cy="620" r="110" className="fill-detalhe" />
      {RAIOS.map((raio, indice) => (
        <circle
          key={raio}
          cx="620"
          cy="620"
          r={raio}
          strokeWidth="44"
          className={indice % 2 === 0 ? 'stroke-texto' : 'stroke-detalhe'}
        />
      ))}
    </svg>
  )
}
