import { partesNome } from '../conteudo/conteudo'
import { MarcadorPendenteComponente } from './MarcadorPendenteComponente'
import { SecaoComponente } from './SecaoComponente'

export function OrigemNomeComponente() {
  return (
    <SecaoComponente id="origem" titulo="De onde vem o nome">
      <dl className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[3fr_2fr] md:gap-12">
        {partesNome.map(({ termo, significado }) => (
          <div key={termo} className="border-detalhe border-t-4 pt-6">
            <dt className="text-detalhe text-5xl font-extrabold tracking-tight md:text-7xl">
              {termo}
            </dt>
            <dd className="mt-6 text-2xl leading-snug">
              {significado ?? (
                <span className="text-detalhe">
                  <MarcadorPendenteComponente descricao={`significado de "${termo}"`} />
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </SecaoComponente>
  )
}
