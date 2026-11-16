import { useEffect, useState } from 'react'
import { paginas } from './contenido'
import { armarHojas } from './armado'
import { Libro } from './componentes/Libro'

const hojas = armarHojas(paginas)

export function App() {
  const total = hojas.length
  const [pasadas, setPasadas] = useState(0)
  const [moviendo, setMoviendo] = useState<number | null>(null)

  const mover = (hacia: 1 | -1) => {
    if (moviendo !== null) return
    const destino = pasadas + hacia
    if (destino < 0 || destino > total) return
    setPasadas(destino)
    setMoviendo(hacia > 0 ? destino - 1 : destino)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') mover(1)
      if (e.key === 'ArrowLeft') mover(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  let marcador = `PÁGINAS ${pasadas * 2 - 1}-${pasadas * 2}`
  if (pasadas === 0) marcador = 'TAPA'
  if (pasadas === total) marcador = 'FIN'

  return (
    <>
      <Libro hojas={hojas} pasadas={pasadas} moviendo={moviendo} mover={mover} terminar={() => setMoviendo(null)} />

      <p className={'pista' + (pasadas > 0 ? ' oculta' : '')}>TOCÁ LA TAPA PARA ABRIR</p>

      <nav className="barra">
        <button type="button" onClick={() => mover(-1)} disabled={pasadas === 0}>◂ Anterior</button>
        <span>{marcador}</span>
        <button type="button" onClick={() => mover(1)} disabled={pasadas === total}>Siguiente ▸</button>
      </nav>
    </>
  )
}
