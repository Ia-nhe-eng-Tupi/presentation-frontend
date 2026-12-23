import { NOME_PROJETO } from '../conteudo/conteudo'
import { SecaoComponente } from './SecaoComponente'

export function OrigemNomeComponente() {
  return (
    <SecaoComponente id="origem" titulo="De onde vem o nome">
      <div className="border-detalhe mt-10 border-t-4 pt-6 md:mt-14">
        <h3 className="text-detalhe text-5xl font-extrabold tracking-tight md:text-7xl">
          {NOME_PROJETO}
        </h3>
        <div className="mt-6 max-w-3xl space-y-4 text-2xl leading-relaxed text-pretty">
          <p>
            O nome reúne três termos. <strong className="text-detalhe">Ia</strong> (îa-, na grafia do
            Tupi Antigo) é um "nós" que inclui quem está ouvindo.{' '}
            <strong className="text-detalhe">Nhe'eng</strong> é o verbo "falar".{' '}
            <strong className="text-detalhe">Tupi</strong> é a língua que o projeto ensina.
          </p>
          <p>Juntos, podem ser lidos como "nós falamos Tupi".</p>
        </div>
      </div>
    </SecaoComponente>
  )
}
