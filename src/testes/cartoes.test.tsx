import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CartaoColaboradorComponente } from '../componentes/CartaoColaboradorComponente'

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
