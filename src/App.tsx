import { useState } from 'react'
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

  return (
    <Libro hojas={hojas} pasadas={pasadas} moviendo={moviendo} mover={mover} terminar={() => setMoviendo(null)} />
  )
}
