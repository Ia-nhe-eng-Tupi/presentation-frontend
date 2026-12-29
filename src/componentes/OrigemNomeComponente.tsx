import { AUDIO_NOME_PROJETO, audiosOrigemNome, NOME_PROJETO } from '../conteudo/conteudo'
import { BotaoPronunciaComponente } from './BotaoPronunciaComponente'
import { SecaoComponente } from './SecaoComponente'

export function OrigemNomeComponente() {
  return (
    <SecaoComponente id="origem" titulo="De onde vem o nome">
      <div className="border-detalhe mt-10 border-t-4 pt-6 md:mt-14">
        <h3 className="text-detalhe flex flex-wrap items-center gap-x-4 text-5xl font-extrabold tracking-tight md:text-7xl">
          {NOME_PROJETO}
          <BotaoPronunciaComponente termo={NOME_PROJETO} arquivo={AUDIO_NOME_PROJETO} className="size-11 md:size-14" />
        </h3>
        <div className="mt-6 max-w-3xl space-y-4 text-2xl leading-relaxed text-pretty">
          <p>
            O nome reúne três termos.{' '}
            <span className="whitespace-nowrap">
              <strong className="text-detalhe">Ia</strong>
              <BotaoPronunciaComponente termo="Ia" arquivo={audiosOrigemNome.Ia} className="ml-1 -mr-1 size-8" />
            </span>{' '}
            significa "todos nós": um "nós" que também inclui quem está ouvindo.{' '}
            <span className="whitespace-nowrap">
              <strong className="text-detalhe">Nhe'eng</strong>
              <BotaoPronunciaComponente termo="Nhe'eng" arquivo={audiosOrigemNome["Nhe'eng"]} className="ml-1 -mr-1 size-8" />
            </span>{' '}
            é o verbo "falar". E{' '}
            <span className="whitespace-nowrap">
              <strong className="text-detalhe">Tupi</strong>
              <BotaoPronunciaComponente termo="Tupi" arquivo={audiosOrigemNome.Tupi} className="ml-1 -mr-1 size-8" />
            </span>{' '}
            é a língua que nos reúne.
          </p>
          <p>Juntos, eles formam um convite: "nós falamos Tupi".</p>
        </div>
      </div>
    </SecaoComponente>
  )
}
