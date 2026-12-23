import { OndasVozComponente } from './OndasVozComponente'

export function HeroComponente() {
  return (
    <section
      aria-labelledby="hero-titulo"
      className="relative overflow-hidden pb-[62vw] md:pb-0"
    >
      <OndasVozComponente className="absolute mask-b-from-45% mask-b-to-95% right-0 bottom-0 w-[58vw] md:w-[38vw] md:max-w-[36rem]" />
      <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-5 pt-10 sm:px-8 md:min-h-[calc(100svh-5rem)] md:py-12">
        <h1
          id="hero-titulo"
          className="text-nome leading-[0.88] font-extrabold tracking-[-0.045em]"
        >
          <span className="block whitespace-nowrap">Ia-nhe'eng</span> <span className="block">Tupi</span>
        </h1>
        <p className="mt-8 max-w-lg text-2xl leading-snug text-pretty md:mt-10 md:max-w-md lg:max-w-lg">
          Uma plataforma para aprender Tupi, um módulo de cada vez.
        </p>
        <a
          href="#projeto"
          className="bg-detalhe text-fundo mt-8 self-start rounded-full px-7 py-4 text-lg font-semibold underline-offset-4 hover:underline"
        >
          Conheça o projeto
        </a>
      </div>
    </section>
  )
}
