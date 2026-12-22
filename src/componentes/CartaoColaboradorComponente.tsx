import type { Colaborador } from '../interface/Conteudo'

interface CartaoColaboradorProps {
  colaborador: Colaborador
}

export function CartaoColaboradorComponente({ colaborador }: CartaoColaboradorProps) {
  const { nome, papel, foto } = colaborador

  return (
    <li>
      {foto ? (
        <img
          src={foto}
          alt={`Foto de ${nome}`}
          loading="lazy"
          className="aspect-[4/5] w-full rounded-2xl object-cover"
        />
      ) : (
        <div className="bg-texto/25 text-texto aspect-[4/5] w-full overflow-hidden rounded-2xl">
          <svg viewBox="0 0 400 500" fill="currentColor" aria-hidden="true" className="size-full">
            <circle cx="200" cy="205" r="82" />
            <path d="M40 500c0-105 68-172 160-172s160 67 160 172z" />
          </svg>
        </div>
      )}
      <h3 className="text-detalhe mt-5 text-3xl font-bold">{nome}</h3>
      <p className="mt-1 text-2xl leading-snug text-balance">{papel}</p>
    </li>
  )
}
