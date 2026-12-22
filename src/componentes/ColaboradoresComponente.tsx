import { colaboradores } from '../conteudo/conteudo'
import { CartaoColaboradorComponente } from './CartaoColaboradorComponente'
import { SecaoComponente } from './SecaoComponente'

export function ColaboradoresComponente() {
  return (
    <SecaoComponente id="colaboradores" titulo="Quem constrói o projeto">
      <ul className="mt-10 grid max-w-4xl gap-10 sm:grid-cols-2 sm:gap-8">
        {colaboradores.map((colaborador) => (
          <CartaoColaboradorComponente key={colaborador.nome} colaborador={colaborador} />
        ))}
      </ul>
    </SecaoComponente>
  )
}
