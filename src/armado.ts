import type { Pagina } from './contenido'

export interface PaginaUbicada {
  pagina: Pagina
  numero: number
  placa?: number
}

export interface HojaArmada {
  frente: PaginaUbicada
  dorso: PaginaUbicada
}

export function armarHojas(paginas: Pagina[]): HojaArmada[] {
  // si quedan impares agrego una en blanco al final
  const lista: Pagina[] = paginas.length % 2 ? [...paginas, { tipo: 'blanca' }] : paginas

  let placas = 0
  const ubicadas = lista.map((pagina, numero): PaginaUbicada =>
    pagina.tipo === 'placa' ? { pagina, numero, placa: ++placas } : { pagina, numero },
  )

  const hojas: HojaArmada[] = []
  for (let i = 0; i < ubicadas.length; i += 2) {
    hojas.push({ frente: ubicadas[i], dorso: ubicadas[i + 1] })
  }
  return hojas
}
