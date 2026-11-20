import { useEffect, useRef, useState } from 'react'

export function useLibro(total: number) {
  const [pasadas, setPasadas] = useState(0)
  const [moviendo, setMoviendo] = useState<number | null>(null)
  const ocupado = useRef(false)
  const timer = useRef(0)

  function terminar() {
    clearTimeout(timer.current)
    ocupado.current = false
    setMoviendo(null)
  }

  function mover(hacia: 1 | -1) {
    // mientras gira una hoja no hago caso a los clicks
    if (ocupado.current) return
    const destino = pasadas + hacia
    if (destino < 0 || destino > total) return

    ocupado.current = true
    setPasadas(destino)
    setMoviendo(hacia > 0 ? destino - 1 : destino)
    // en el celu no hay giro asi que nunca llega el transitionend
    timer.current = window.setTimeout(terminar, 1200)
  }

  useEffect(() => {
    const teclas = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') mover(1)
      if (e.key === 'ArrowLeft') mover(-1)
    }
    window.addEventListener('keydown', teclas)
    return () => window.removeEventListener('keydown', teclas)
  })

  return { pasadas, moviendo, mover, terminar }
}
