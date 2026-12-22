import { CabecalhoComponente } from './componentes/CabecalhoComponente'
import { ColaboradoresComponente } from './componentes/ColaboradoresComponente'
import { HeroComponente } from './componentes/HeroComponente'
import { IdeiaProjetoComponente } from './componentes/IdeiaProjetoComponente'
import { OrigemNomeComponente } from './componentes/OrigemNomeComponente'
import { PrimeirasPalavrasComponente } from './componentes/PrimeirasPalavrasComponente'
import { RodapeComponente } from './componentes/RodapeComponente'

export function App() {
  return (
    <>
      <CabecalhoComponente />
      <main>
        <HeroComponente />
        <OrigemNomeComponente />
        <IdeiaProjetoComponente />
        <PrimeirasPalavrasComponente />
        <ColaboradoresComponente />
      </main>
      <RodapeComponente />
    </>
  )
}
