import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CartaoColaboradorComponente } from '../componentes/CartaoColaboradorComponente'
import { CartaoPalavraComponente } from '../componentes/CartaoPalavraComponente'

describe('CartaoPalavraComponente', () => {
  it('marca como pendente a palavra sem termo validado', () => {
    render(<CartaoPalavraComponente palavra={{ portugues: 'água' }} />)

    expect(screen.getByText('[PENDENTE: termo em Tupi para "água"]')).toBeTruthy()
  })

  it('mostra o termo quando ele existe', () => {
    render(<CartaoPalavraComponente palavra={{ portugues: 'exemplo', tupi: 'termo de teste' }} />)

    expect(screen.getByText('termo de teste')).toBeTruthy()
    expect(screen.queryByText(/PENDENTE/)).toBeNull()
  })
})

describe('CartaoColaboradorComponente', () => {
  it('troca a silhueta pela foto quando ela é informada', () => {
    render(
      <CartaoColaboradorComponente
        colaborador={{ nome: 'Pessoa Teste', papel: 'Papel', foto: '/pessoa.jpg' }}
      />,
    )

    expect(screen.getByRole('img', { name: 'Foto de Pessoa Teste' }).getAttribute('src')).toBe(
      '/pessoa.jpg',
    )
  })
})
