import { colaboradores } from '../conteudo/conteudo'
import { CartaoColaboradorComponente } from './CartaoColaboradorComponente'
import { SecaoComponente } from './SecaoComponente'

export function ColaboradoresComponente() {
  return (
    <SecaoComponente id="colaboradores" titulo="Quem constrói o projeto">
      <ul className="mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {colaboradores.map((colaborador) => (
          <CartaoColaboradorComponente key={colaborador.nome} colaborador={colaborador} />
        ))}
      </ul>
    </SecaoComponente>
  )
}
