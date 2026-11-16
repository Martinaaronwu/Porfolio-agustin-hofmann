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
  const { pagina, numero, placa } = ubicada
  let clase = `cara ${cara}` + (cara === 'dorso' ? ' par' : '')
  let contenido: ReactNode = null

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

    case 'ficha':
      contenido = (
        <>
          <div className="cuerpo-pag" style={{ gap: 16 }}>
            <p className="rot">{pagina.rotulo}</p>
            <dl className="lista">
              {pagina.datos.map(d => (
                <div key={d.campo}>
                  <dt className="rot">{d.campo}</dt>
                  <dd className="dato">{d.valor}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Folio numero={numero} texto={pagina.folio} />
        </>
      )
      break

    case 'placa':
      contenido = (
        <>
          <div className="cuerpo-pag" style={{ gap: 12 }}>
            <p className="rot">Placa {String(placa).padStart(2, '0')} - {pagina.nombre}</p>
            <div className="marco-foto plena">
              <img
                src={pagina.foto.src}
                width={pagina.foto.ancho}
                height={pagina.foto.alto}
                alt={pagina.foto.alt}
                loading="lazy"
                style={{ objectPosition: pagina.foto.encuadre }}
              />
            </div>
            <p className="rot">{pagina.pie}</p>
          </div>
          <Folio numero={numero} texto={pagina.nombre} />
        </>
      )
      break

    case 'contacto':
      contenido = (
        <>
          <div className="cuerpo-pag" style={{ justifyContent: 'flex-end', gap: 12 }}>
            <p className="rot">{pagina.rotulo}</p>
            <p className="parr mail">
              <a href={`mailto:${pagina.email}`}>{pagina.email}</a>
            </p>
            <p className="parr gris">{pagina.nota}</p>
            <p className="dato gris">{pagina.cierre}</p>
          </div>
          <Folio numero={numero} texto={pagina.folio} />
        </>
      )
      break

    case 'blanca':
      contenido = <div className="cuerpo-pag" />
      break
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
