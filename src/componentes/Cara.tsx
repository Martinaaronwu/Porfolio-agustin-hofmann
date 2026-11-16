import type { ReactNode } from 'react'
import type { PaginaUbicada } from '../armado'

type Props = {
  ubicada: PaginaUbicada
  cara: 'frente' | 'dorso' // frente = pagina derecha, dorso = izquierda
  enTapa: boolean
}

function Folio({ numero, texto }: { numero: number; texto: string }) {
  return (
    <div className="folio">
      <span className="dato">{numero}</span>
      <span className="rot">{texto}</span>
    </div>
  )
}

export function Cara({ ubicada, cara, enTapa }: Props) {
  const { pagina, numero } = ubicada
  let clase = `cara ${cara}` + (cara === 'dorso' ? ' par' : '')
  let contenido: ReactNode = <div className="cuerpo-pag" />

  switch (pagina.tipo) {
    case 'tapa':
      clase += ' tapa-foto'
      contenido = (
        <>
          <img src={pagina.foto.src} width={pagina.foto.ancho} height={pagina.foto.alto} alt={pagina.foto.alt} />
          <div className="velo" />
          <div className="rev">
            <div className="nombre-centro">
              <p className="nc-nombre">{pagina.nombre.toUpperCase()}</p>
              <p className="nc-sub">{pagina.bajada}</p>
            </div>
          </div>
        </>
      )
      break

    case 'portadilla':
      contenido = (
        <>
          <div className="cuerpo-pag" style={{ justifyContent: 'center', gap: 14 }}>
            <p className="rot">{pagina.rotulo}</p>
            <h1 className="tit">{pagina.titulo}</h1>
            <p className="parr gris">{pagina.bajada}</p>
          </div>
          <Folio numero={numero} texto={pagina.folio} />
        </>
      )
      break

    // TODO: ficha, placas y contacto
  }

  // interior de la tapa: la hoja va pegada encima del carton
  if (enTapa && cara === 'dorso') {
    clase += ' tapa-interior pag-tapa'
    contenido = <div className="pegada-pag">{contenido}</div>
  }

  return (
    <div className={clase}>
      {contenido}
      <div className="luz" />
    </div>
  )
}
