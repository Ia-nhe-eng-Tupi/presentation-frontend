import type { Colaborador } from '../interface/Conteudo'

interface CartaoColaboradorProps {
  colaborador: Colaborador
}

export function CartaoColaboradorComponente({ colaborador }: CartaoColaboradorProps) {
  const { nome, papel, foto, enquadramento } = colaborador

  return (
    <li className="group border-detalhe/25 hover:border-detalhe hover:bg-detalhe hover:shadow-detalhe/30 flex min-h-56 overflow-hidden rounded-3xl border-2 transition duration-300 hover:shadow-xl motion-safe:hover:-translate-y-2 sm:min-h-64">
      <div className="bg-texto/25 text-texto relative w-2/5 shrink-0 overflow-hidden">
        {foto ? (
          <img
            src={foto}
            alt={`Foto de ${nome}`}
            loading="lazy"
            style={{ objectPosition: enquadramento }}
            className="absolute inset-0 size-full object-cover transition duration-500 motion-safe:group-hover:scale-105"
          />
        ) : (
          <svg
            viewBox="0 0 400 500"
            fill="currentColor"
            aria-hidden="true"
            className="absolute inset-0 size-full"
          >
            <circle cx="200" cy="205" r="82" />
            <path d="M40 500c0-105 68-172 160-172s160 67 160 172z" />
          </svg>
        )}
      </div>
      <div className="text-detalhe group-hover:text-fundo flex flex-col justify-center gap-3 p-5 transition-colors duration-300 sm:p-8">
        <h3 className="text-2xl leading-tight font-bold sm:text-3xl">{nome}</h3>
        <p className="text-lg leading-snug text-pretty sm:text-xl">{papel}</p>
      </div>
    </li>
  )
}
