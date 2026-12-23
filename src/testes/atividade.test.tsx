import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PrimeirasPalavrasComponente } from '../componentes/PrimeirasPalavrasComponente'
import { frasesLacuna, palavrasDemonstracao } from '../conteudo/atividade'

const clicar = (nome: string) => fireEvent.click(screen.getByRole('button', { name: nome }))
const termo = (portugues: string) =>
  palavrasDemonstracao.find((palavra) => palavra.portugues === portugues)?.tupi ?? ''

function abrirExercicio() {
  render(<PrimeirasPalavrasComponente />)
  clicar('Praticar')
  clicar('Próximo')
}

describe('atividade de demonstração', () => {
  it('toda frase oferece a própria resposta e só palavras que foram apresentadas', () => {
    const apresentadas = palavrasDemonstracao.map(({ portugues }) => portugues)

    for (const { resposta, opcoes } of frasesLacuna) {
      expect(opcoes).toContain(resposta)
      expect(apresentadas).toEqual(expect.arrayContaining(opcoes))
    }
  })

  it('abre a lista de palavras com curiosidades e sem links de fonte', () => {
    render(<PrimeirasPalavrasComponente />)
    expect(screen.queryByRole('dialog')).toBeNull()

    clicar('Praticar')

    const janela = screen.getByRole('dialog')
    expect(janela.textContent).toContain('Leia essas palavras em Tupi')
    expect(janela.textContent).toContain(palavrasDemonstracao[0]?.curiosidade)
    expect(screen.queryByRole('link')).toBeNull()
  })

  it('mostra o resultado assim que a palavra é escolhida e só avança no acerto', () => {
    abrirExercicio()

    clicar(termo('casa'))
    expect(screen.getByRole('status').textContent).toContain('Ainda não')
    expect(screen.getByTestId('lacuna').textContent).toBe('lacuna')
    expect(screen.getByRole('button', { name: termo('casa') }).className).toContain('bg-erro')
    expect(screen.queryByRole('button', { name: 'Próxima frase' })).toBeNull()

    clicar(termo('lua'))
    expect(screen.getByRole('status').textContent).toContain('encaixou')
    expect(screen.getByTestId('lacuna').textContent).toBe(termo('lua'))
    expect(screen.getByRole('button', { name: termo('lua') }).className).toContain('invisible')

    clicar('Próxima frase')
    expect(screen.getByText(`Frase 2 de ${frasesLacuna.length}`)).toBeTruthy()
  })

  it('preenche a lacuna quando a palavra é arrastada até ela', () => {
    abrirExercicio()
    const lacuna = screen.getByTestId('lacuna')
    lacuna.getBoundingClientRect = () => new DOMRect(100, 100, 120, 40)
    const palavra = screen.getByRole('button', { name: termo('lua') })

    // O jsdom não tem ponteiro real para capturar.
    palavra.setPointerCapture = () => {}

    fireEvent.pointerDown(palavra, { clientX: 10, clientY: 300 })
    fireEvent.pointerMove(palavra, { clientX: 150, clientY: 120 })
    fireEvent.pointerUp(palavra, { clientX: 150, clientY: 120 })

    expect(lacuna.textContent).toBe(termo('lua'))
    expect(screen.getByRole('status').textContent).toContain('encaixou')
  })

  it('percorre todas as frases e fecha a janela', () => {
    abrirExercicio()

    frasesLacuna.forEach(({ resposta }, indice) => {
      clicar(termo(resposta))
      clicar(indice === frasesLacuna.length - 1 ? 'Concluir' : 'Próxima frase')
    })

    expect(screen.getByText('Você completou a atividade inicial.')).toBeTruthy()
    clicar('Fechar')
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
