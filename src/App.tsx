import { paginas } from './contenido'
import { armarHojas } from './armado'
import { useLibro } from './useLibro'
import { Libro } from './componentes/Libro'

const hojas = armarHojas(paginas)

export function App() {
  const total = hojas.length
  const { pasadas, moviendo, mover, terminar } = useLibro(total)

  let marcador = `PÁGINAS ${pasadas * 2 - 1}-${pasadas * 2}`
  if (pasadas === 0) marcador = 'TAPA'
  if (pasadas === total) marcador = 'FIN'

  return (
    <>
      <Libro hojas={hojas} pasadas={pasadas} moviendo={moviendo} mover={mover} terminar={terminar} />

      <p className={'pista' + (pasadas > 0 ? ' oculta' : '')}>TOCÁ LA TAPA PARA ABRIR</p>

      <nav className="barra">
        <button type="button" onClick={() => mover(-1)} disabled={pasadas === 0}>◂ Anterior</button>
        <span aria-live="polite">{marcador}</span>
        <button type="button" onClick={() => mover(1)} disabled={pasadas === total}>Siguiente ▸</button>
      </nav>
    </>
  )
}
