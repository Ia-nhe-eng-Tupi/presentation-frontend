import type { ReactNode } from 'react'

interface IconePalavraProps {
  /** Valor de `portugues` da palavra. */
  palavra: string
  className?: string
}

const DESENHOS: Record<string, ReactNode> = {
  água: <path d="M24 6c8 10 13 17 13 24a13 13 0 0 1-26 0c0-7 5-14 13-24z" />,
  sol: (
    <>
      <circle cx="24" cy="24" r="9" />
      <path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4" />
    </>
  ),
  lua: <path d="M30 6a18 18 0 1 0 12 26 15 15 0 0 1-12-26z" />,
  casa: <path d="M6 23 24 8l18 15M11 20v20h26V20M20 40V29h8v11" />,
  peixe: (
    <>
      <path d="M6 24c8-14 24-14 30 0-6 14-22 14-30 0zM36 24l8-9v18z" />
      <circle cx="15" cy="21" r="1.5" />
    </>
  ),
  mato: <path d="M24 42V20M24 30c-2-9-8-13-15-13 0 8 6 13 15 13zM24 24c1-10 7-16 16-17 0 10-6 17-16 17zM10 42h28" />,
  pedra: <path d="M7 38 12 22l11-10 13 6 6 20zM23 12l-2 14 15-8M21 26 12 22" />,
  árvore: <path d="M24 44V26M24 32l-6-5M24 6c-7 0-10 5-10 8-5 1-7 5-6 9 1 4 5 6 9 5h14c4 1 8-1 9-5 1-4-1-8-6-9 0-3-3-8-10-8zM16 44h16" />,
}

export function IconePalavraComponente({ palavra, className }: IconePalavraProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {DESENHOS[palavra]}
    </svg>
  )
}
