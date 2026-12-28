interface MarcaProps {
  className?: string
}

/** Logo do projeto. É decorativa: o nome do projeto aparece escrito ao lado. */
export function MarcaComponente({ className = '' }: MarcaProps) {
  return <img src="/images/logo.png" alt="" className={`object-contain ${className}`} />
}
