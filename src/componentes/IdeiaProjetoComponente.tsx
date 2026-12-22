import { SecaoComponente } from './SecaoComponente'
import { TrilhaModulosComponente } from './TrilhaModulosComponente'

export function IdeiaProjetoComponente() {
  return (
    <SecaoComponente id="projeto" titulo="Aprender Tupi um módulo de cada vez">
      <div className="mt-8 grid items-center gap-12 md:grid-cols-[3fr_2fr] md:gap-16">
        <div className="max-w-2xl space-y-6 text-2xl leading-relaxed text-pretty">
          <p>
            O Ia-nhe'eng Tupi é uma plataforma de ensino construída junto com os{' '}
            <strong className="text-detalhe">povos indígenas</strong>. O aprendizado é dividido em
            módulos, e cada um gira em torno de um tema.
          </p>
          <p>
            No módulo de saudações, por exemplo, você aprende a cumprimentar em Tupi e depois
            pratica com atividades sobre o que acabou de ver. O conteúdo só entra na plataforma
            depois de validado por quem colabora com o projeto.
          </p>
        </div>
        <TrilhaModulosComponente className="mx-auto w-full max-w-sm" />
      </div>
    </SecaoComponente>
  )
}
