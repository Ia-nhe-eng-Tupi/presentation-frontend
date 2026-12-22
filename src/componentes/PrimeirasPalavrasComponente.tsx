import { primeirasPalavras } from '../conteudo/conteudo'
import { CartaoPalavraComponente } from './CartaoPalavraComponente'
import { SecaoComponente } from './SecaoComponente'

export function PrimeirasPalavrasComponente() {
  return (
    <SecaoComponente id="palavras" titulo="Primeiras palavras">
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {primeirasPalavras.map((palavra) => (
          <CartaoPalavraComponente key={palavra.portugues} palavra={palavra} />
        ))}
      </ul>
    </SecaoComponente>
  )
}
