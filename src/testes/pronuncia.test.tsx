import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { pararAudio } from '../audio/reprodutorAudio'
import { BotaoPronunciaComponente } from '../componentes/BotaoPronunciaComponente'
import { OrigemNomeComponente } from '../componentes/OrigemNomeComponente'
import { PrimeirasPalavrasComponente } from '../componentes/PrimeirasPalavrasComponente'
import { palavrasDemonstracao } from '../conteudo/atividade'

/** O jsdom não toca áudio: este dublê registra o que foi pedido. */
class AudioFalso {
  static criados: AudioFalso[] = []
  onended: (() => void) | null = null
  onerror: (() => void) | null = null
  pausado = false
  tocou = 0

  src: string

  constructor(src: string) {
    this.src = src
    AudioFalso.criados.push(this)
  }

  play() {
    this.tocou += 1
    return Promise.resolve()
  }

  pause() {
    this.pausado = true
  }

  terminar() {
    this.onended?.()
  }
}

const botao = (termo: string) => screen.getByRole('button', { name: `Ouvir a pronúncia de ${termo}` })

beforeEach(() => {
  AudioFalso.criados = []
  vi.stubGlobal('Audio', AudioFalso)
})

afterEach(() => {
  act(() => pararAudio())
  vi.unstubAllGlobals()
})

describe('botão de pronúncia', () => {
  it('não aparece quando o termo não tem gravação', () => {
    render(<BotaoPronunciaComponente termo="oka" />)
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('toca o áudio uma vez, indica que está tocando e volta ao normal no fim', () => {
    render(<BotaoPronunciaComponente termo="oka" arquivo="/audios/oka.mp3" />)
    expect(AudioFalso.criados).toHaveLength(0)
    expect(botao('oka').getAttribute('aria-pressed')).toBe('false')

    fireEvent.click(botao('oka'))
    expect(AudioFalso.criados).toHaveLength(1)
    expect(AudioFalso.criados[0]?.src).toBe('/audios/oka.mp3')
    expect(AudioFalso.criados[0]?.tocou).toBe(1)
    expect(botao('oka').getAttribute('aria-pressed')).toBe('true')

    act(() => AudioFalso.criados[0]?.terminar())
    expect(botao('oka').getAttribute('aria-pressed')).toBe('false')
  })

  it('toca de novo, do início, quando apertado outra vez', () => {
    render(<BotaoPronunciaComponente termo="oka" arquivo="/audios/oka.mp3" />)
    fireEvent.click(botao('oka'))
    fireEvent.click(botao('oka'))

    expect(AudioFalso.criados).toHaveLength(2)
    expect(AudioFalso.criados[0]?.pausado).toBe(true)
    expect(AudioFalso.criados[1]?.tocou).toBe(1)
    expect(botao('oka').getAttribute('aria-pressed')).toBe('true')
  })

  it('para o áudio anterior ao apertar outro botão', () => {
    render(
      <>
        <BotaoPronunciaComponente termo="oka" arquivo="/audios/oka.mp3" />
        <BotaoPronunciaComponente termo="pirá" arquivo="/audios/pira.mp3" />
      </>,
    )
    fireEvent.click(botao('oka'))
    fireEvent.click(botao('pirá'))

    expect(AudioFalso.criados[0]?.pausado).toBe(true)
    expect(botao('oka').getAttribute('aria-pressed')).toBe('false')
    expect(botao('pirá').getAttribute('aria-pressed')).toBe('true')
  })

  it('volta ao normal quando o áudio não pode ser tocado', async () => {
    vi.spyOn(AudioFalso.prototype, 'play').mockRejectedValueOnce(new Error('bloqueado'))
    render(<BotaoPronunciaComponente termo="oka" arquivo="/audios/oka.mp3" />)

    await act(async () => fireEvent.click(botao('oka')))

    expect(botao('oka').getAttribute('aria-pressed')).toBe('false')
  })

  it('para o áudio quando o botão sai da tela', () => {
    const { unmount } = render(<BotaoPronunciaComponente termo="oka" arquivo="/audios/oka.mp3" />)
    fireEvent.click(botao('oka'))

    unmount()

    expect(AudioFalso.criados[0]?.pausado).toBe(true)
  })

  it('funciona pelo teclado, que ativa o botão como um clique', () => {
    render(<BotaoPronunciaComponente termo="oka" arquivo="/audios/oka.mp3" />)
    const elemento = botao('oka')

    expect(elemento.tagName).toBe('BUTTON')
    expect(elemento.getAttribute('type')).toBe('button')
    elemento.focus()
    expect(document.activeElement).toBe(elemento)
  })
})

describe('pronúncia na origem do nome', () => {
  it('mostra um botão no título, com a gravação do nome completo', () => {
    render(<OrigemNomeComponente />)

    fireEvent.click(botao("Ia-nhe'eng Tupi"))

    expect(AudioFalso.criados.at(-1)?.src).toBe('/audios/ia-nheeng-tupi.mp3')
  })

  it('mostra um botão para Ia, Nhe\'eng e Tupi, cada um com o próprio áudio', () => {
    render(<OrigemNomeComponente />)

    const esperados = { Ia: '/audios/ia.mp3', "Nhe'eng": '/audios/nheeng.mp3', Tupi: '/audios/tupi.mp3' }
    for (const [termo, arquivo] of Object.entries(esperados)) {
      fireEvent.click(botao(termo))
      expect(AudioFalso.criados.at(-1)?.src).toBe(arquivo)
    }
    expect(AudioFalso.criados).toHaveLength(3)
  })
})

describe('pronúncia na atividade', () => {
  it('mostra um botão para cada termo da lista, com o áudio do termo', () => {
    render(<PrimeirasPalavrasComponente />)
    fireEvent.click(screen.getByRole('button', { name: 'Praticar' }))

    expect(palavrasDemonstracao).toHaveLength(8)
    for (const { tupi, audio } of palavrasDemonstracao) {
      expect(audio).toMatch(/^\/audios\/[a-z]+\.mp3$/)
      fireEvent.click(botao(tupi))
      expect(AudioFalso.criados.at(-1)?.src).toBe(audio)
    }
    expect(AudioFalso.criados).toHaveLength(8)
  })

  it('não toca nada sozinho e para o áudio ao fechar a atividade', () => {
    render(<PrimeirasPalavrasComponente />)
    fireEvent.click(screen.getByRole('button', { name: 'Praticar' }))
    expect(AudioFalso.criados).toHaveLength(0)

    fireEvent.click(botao('oka'))
    fireEvent.click(screen.getByRole('button', { name: 'Fechar' }))

    expect(AudioFalso.criados[0]?.pausado).toBe(true)
  })

  it('para o áudio ao passar para os exercícios', () => {
    render(<PrimeirasPalavrasComponente />)
    fireEvent.click(screen.getByRole('button', { name: 'Praticar' }))
    fireEvent.click(botao('oka'))

    fireEvent.click(screen.getByRole('button', { name: 'Próximo' }))

    expect(AudioFalso.criados[0]?.pausado).toBe(true)
  })
})
