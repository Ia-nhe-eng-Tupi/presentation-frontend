import { useState } from 'react'
import { AtividadeModalComponente } from './AtividadeModalComponente'
import { SecaoComponente } from './SecaoComponente'

export function PrimeirasPalavrasComponente() {
  const [aberta, setAberta] = useState(false)

  return (
    <SecaoComponente id="palavras" titulo="Primeiras palavras">
      <p className="mt-6 max-w-2xl text-2xl leading-relaxed text-pretty">
        Para demonstração, você pode acessar uma atividade inicial: conheça algumas palavras e
        depois use-as para completar frases.
      </p>
      <button
        type="button"
        onClick={() => setAberta(true)}
        className="bg-detalhe text-fundo mt-8 cursor-pointer rounded-full px-10 py-4 text-lg font-semibold underline-offset-4 hover:underline"
      >
        Praticar
      </button>
      {aberta && <AtividadeModalComponente aoFechar={() => setAberta(false)} />}
    </SecaoComponente>
  )
}
