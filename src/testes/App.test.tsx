import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from '../App'

describe('App', () => {
  it('mostra as seções na ordem definida', () => {
    render(<App />)

    const titulos = screen
      .getAllByRole('heading')
      .filter(({ tagName }) => tagName === 'H1' || tagName === 'H2')
      .map(({ textContent }) => textContent)

    expect(titulos).toEqual([
      "Ia-nhe'eng Tupi",
      'De onde vem o nome',
      'Aprender Tupi um módulo de cada vez',
      'Primeiras palavras',
      'Quem constrói o projeto',
    ])
  })

  it('explica a origem do nome sem marcadores pendentes', () => {
    render(<App />)
    const secao = screen.getByRole('region', { name: 'De onde vem o nome' })

    expect(secao.textContent).toContain('nós falamos Tupi')
    expect(secao.textContent).not.toContain('PENDENTE')
  })

  it('mostra somente o nome do projeto no cabeçalho', () => {
    render(<App />)

    expect(screen.getByRole('banner').textContent).toBe("Ia-nhe'eng Tupi")
  })

  it('leva o botão do hero até uma seção existente', () => {
    const { container } = render(<App />)
    const destino = screen.getByRole('link', { name: 'Conheça o projeto' }).getAttribute('href')

    expect(destino).toBe('#projeto')
    expect(container.querySelector('#projeto')).not.toBeNull()
  })

  it('apresenta os colaboradores com seus papéis', () => {
    render(<App />)
    const secao = within(screen.getByRole('region', { name: 'Quem constrói o projeto' }))

    expect(secao.getByText('Clara Padilha')).toBeTruthy()
    expect(secao.getByText('Indígena Potiguara e idealizadora do projeto')).toBeTruthy()
    expect(secao.getByText('Peterson William')).toBeTruthy()
    expect(secao.getByText('Desenvolvedor')).toBeTruthy()
    expect(secao.getByText('Maiza')).toBeTruthy()
    expect(secao.getByText('Desenvolvedora')).toBeTruthy()
  })

  it('cita os povos indígenas somente na seção da ideia do projeto', () => {
    const { container } = render(<App />)
    const total = container.textContent?.match(/povos indígenas/gi)?.length
    const naSecao = container.querySelector('#projeto')?.textContent?.match(/povos indígenas/gi)?.length

    expect(total).toBe(1)
    expect(naSecao).toBe(1)
  })
})
