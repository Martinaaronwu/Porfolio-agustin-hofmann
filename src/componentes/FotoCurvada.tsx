import { useEffect, useRef, useState } from 'react'
import type { Foto } from '../contenido'

// La foto se "dobla" cerca del lomo: la corto en tiras y las tiras del 30%
// mas cercano al pliegue van sobre un arco (se angostan y se oscurecen).
// Se dibuja todo en un canvas y queda como UNA imagen. Probe con una <img>
// por tira y Chrome dejaba de respetar backface-visibility al girar la hoja.
const ZONA = 0.3
const ARCO = 1.0
const TIRAS = 30

type Props = {
  foto: Foto
  lado: 'izq' | 'der' // de que lado del libro cae la pagina
}

function dibujar(img: HTMLImageElement, W: number, H: number, lomoDer: boolean, encuadre: string) {
  // mismo recorte que object-fit: cover
  const k = Math.max(W / img.naturalWidth, H / img.naturalHeight)
  const [px, py = 50] = encuadre.split(' ').map(parseFloat)
  const ox = (img.naturalWidth * k - W) * px / 100
  const oy = (img.naturalHeight * k - H) * py / 100

  const c = ZONA * W
  const R = c / ARCO
  const P = W * 16
  const proy = (d: number) => {
    if (d >= c) return [d, 1]
    const a = (c - d) / R
    return [c - R * Math.sin(a), P / (P + R * (1 - Math.cos(a)))]
  }

  const cortes: number[] = []
  for (let i = 0; i <= TIRAS; i++) cortes.push(c * i / TIRAS)
  cortes.push(W)

  const dpr = Math.min(2, window.devicePixelRatio)
  const cv = document.createElement('canvas')
  cv.width = Math.round(W * dpr)
  cv.height = Math.round(H * dpr)
  const g = cv.getContext('2d')!
  g.scale(dpr, dpr)

  for (let i = 0; i < cortes.length - 1; i++) {
    const d0 = cortes[i], d1 = cortes[i + 1]
    const [o0, s0] = proy(d0)
    const [o1, s1] = proy(d1)
    const sy = (s0 + s1) / 2
    const fuente = lomoDer ? W - d1 : d0
    const x = lomoDer ? W - o1 : o0
    const ancho = o1 - o0 + 0.6 // +0.6 para que no se vean rayitas entre tiras
    const arriba = H * (1 - sy) / 2

    g.drawImage(img, (fuente + ox) / k, oy / k, (d1 - d0) / k, H / k, x, arriba, ancho, H * sy)

    const am = 1 - Math.cos(Math.min((c - Math.min(d0, c)) / R, ARCO))
    g.fillStyle = `rgba(36,25,10,${am / (1 - Math.cos(ARCO)) * 0.55})`
    g.fillRect(x, arriba, ancho, H * sy)
  }
  return cv.toDataURL('image/webp', 0.92)
}

export function FotoCurvada({ foto, lado }: Props) {
  const marco = useRef<HTMLDivElement>(null)
  const original = useRef<HTMLImageElement>(null)
  const [curva, setCurva] = useState<string | null>(null)
  const encuadre = foto.encuadre ?? '50% 50%'

  useEffect(() => {
    const m = marco.current!
    const img = original.current!
    const desktop = window.matchMedia('(min-width: 821px)')
    let espera = 0

    function curvar() {
      // en el celu va la foto plana
      if (!desktop.matches) return setCurva(null)
      if (!img.naturalWidth || !m.clientWidth) return
      setCurva(dibujar(img, m.clientWidth, m.clientHeight, lado === 'izq', encuadre))
    }

    // espero a que termine de cambiar el tamaño, si no redibuja mil veces
    const ro = new ResizeObserver(() => {
      clearTimeout(espera)
      espera = window.setTimeout(curvar, 150)
    })
    ro.observe(m)
    desktop.addEventListener('change', curvar)
    img.addEventListener('load', curvar)
    curvar()

    return () => {
      clearTimeout(espera)
      ro.disconnect()
      desktop.removeEventListener('change', curvar)
      img.removeEventListener('load', curvar)
    }
  }, [lado, encuadre, foto.src])

  return (
    <div ref={marco} className={'marco-foto plena' + (curva ? ' curvada' : '')}>
      <img
        ref={original}
        src={foto.src}
        width={foto.ancho}
        height={foto.alto}
        alt={foto.alt}
        loading="lazy"
        style={{ objectPosition: encuadre }}
      />
      {curva && <img className="curva" src={curva} alt="" />}
    </div>
  )
}
