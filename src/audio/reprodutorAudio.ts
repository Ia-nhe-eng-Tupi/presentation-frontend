import { useSyncExternalStore } from 'react'

/*
 * Só um áudio toca por vez: o reprodutor é único e compartilhado por todos os botões.
 * `tocando` guarda o arquivo em reprodução, ou `null` quando não há nenhum.
 */
let elemento: HTMLAudioElement | null = null
let tocando: string | null = null
const ouvintes = new Set<() => void>()

function definirTocando(arquivo: string | null) {
  tocando = arquivo
  ouvintes.forEach((ouvinte) => ouvinte())
}

/** Para o áudio só se for o do arquivo informado. */
export function pararAudioDe(arquivo: string) {
  if (tocando === arquivo) pararAudio()
}

export function pararAudio() {
  if (elemento) {
    elemento.pause()
    elemento.onended = null
    elemento.onerror = null
    elemento = null
  }
  definirTocando(null)
}

/** Toca o arquivo uma vez, do início, interrompendo o que estiver tocando. */
export function tocarAudio(arquivo: string) {
  pararAudio()
  const novo = new Audio(arquivo)
  elemento = novo
  const encerrar = () => {
    if (elemento === novo) pararAudio()
  }
  novo.onended = encerrar
  novo.onerror = encerrar
  definirTocando(arquivo)
  Promise.resolve(novo.play()).catch(encerrar)
}

function assinar(ouvinte: () => void) {
  ouvintes.add(ouvinte)
  return () => {
    ouvintes.delete(ouvinte)
  }
}

/** Indica se o arquivo informado é o que está tocando agora. */
export function useAudioTocando(arquivo: string | undefined) {
  const atual = useSyncExternalStore(assinar, () => tocando)
  return arquivo !== undefined && atual === arquivo
}
