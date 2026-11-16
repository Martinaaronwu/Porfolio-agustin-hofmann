import type { CSSProperties } from 'react'
import type { HojaArmada } from '../armado'
import { Cara } from './Cara'

type Props = {
  hojas: HojaArmada[]
  pasadas: number
  moviendo: number | null
  mover: (hacia: 1 | -1) => void
  terminar: () => void
}

export function Libro({ hojas, pasadas, moviendo, mover, terminar }: Props) {
  const total = hojas.length

  // ancho de la pila de hojas de cada lado
  const cantoIzq = { '--canto': `${pasadas * 1.6 + 2}px` } as CSSProperties
  const cantoDer = { '--canto': `${(total - pasadas) * 1.6 + 2}px` } as CSSProperties

  return (
    <div className="escena">
      <div className={'libro' + (pasadas > 0 ? ' abierto' : '')}>
        <div className="sombra" />

        <div className="bloque">
          <div className="contratapa" />
          <div className="base izq" />
          <div className="base der" />
          <div className="canto izq" style={cantoIzq} />
          <div className="canto der" style={cantoDer} />
          <div className="lomo" />

          {hojas.map((hoja, i) => {
            let clase = 'hoja'
            if (i === 0) clase += ' tapa'
            if (i < pasadas) clase += ' pasada'
            if (i === moviendo) clase += ' moviendo'
            // las que faltan: la primera arriba. las pasadas: la ultima arriba
            const z = i < pasadas ? 10 + i : 10 + total - i

            return (
              <div
                key={i}
                className={clase}
                style={{ zIndex: z }}
                onTransitionEnd={e => {
                  if (e.target === e.currentTarget && e.propertyName === 'transform' && i === moviendo) terminar()
                }}
              >
                <Cara ubicada={hoja.frente} cara="frente" enTapa={i === 0} />
                <Cara ubicada={hoja.dorso} cara="dorso" enTapa={i === 0} />
              </div>
            )
          })}

          <div className="union" />
          <div className="zona ant" aria-hidden="true" onClick={() => mover(-1)} />
          <div className="zona sig" aria-hidden="true" onClick={() => mover(1)} />
        </div>
      </div>
    </div>
  )
}
