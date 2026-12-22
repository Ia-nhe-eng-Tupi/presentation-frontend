import { pilaresProjeto } from '../conteudo/conteudo'
import { SecaoComponente } from './SecaoComponente'

export function IdeiaProjetoComponente() {
  return (
    <SecaoComponente id="projeto" titulo="Aprender Tupi um módulo de cada vez">
      <div className="mt-8 grid gap-12 md:grid-cols-[2fr_3fr] md:gap-16">
        <p className="max-w-md text-2xl leading-snug text-pretty">
          O Ia-nhe'eng Tupi será uma plataforma de ensino dividida em módulos, do primeiro
          cumprimento em diante.
        </p>
        <ul className="divide-texto/40 divide-y">
          {pilaresProjeto.map(({ titulo, descricao }) => (
            <li key={titulo} className="py-7 first:pt-0 last:pb-0">
              <h3 className="text-detalhe text-2xl font-bold md:text-3xl">{titulo}</h3>
              <p className="mt-2 max-w-xl text-2xl leading-snug text-pretty">{descricao}</p>
            </li>
          ))}
        </ul>
      </div>
    </SecaoComponente>
  )
}
