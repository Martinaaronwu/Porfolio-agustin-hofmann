// Contenido del book. Las paginas van en orden y se arman solas en hojas
// (0 = tapa, 1 = interior de la tapa, 2-3 = primera hoja, etc).
// Para sumar una foto: meterla en public/fotos y agregar una 'placa'.

export interface Foto {
  src: string
  ancho: number
  alto: number
  alt: string
  encuadre?: string // object-position, por defecto centrado
}

export type Pagina =
  | { tipo: 'tapa'; foto: Foto; nombre: string; bajada: string }
  | { tipo: 'portadilla'; rotulo: string; titulo: string; bajada: string; folio: string }
  | { tipo: 'ficha'; rotulo: string; datos: { campo: string; valor: string }[]; folio: string }
  | { tipo: 'placa'; nombre: string; foto: Foto; pie: string }
  | { tipo: 'contacto'; rotulo: string; email: string; nota: string; cierre: string; folio: string }
  | { tipo: 'blanca' }

export const paginas: Pagina[] = [
  {
    tipo: 'tapa',
    nombre: 'Agustín Hofmann',
    bajada: 'Modelaje',
    foto: {
      src: '/fotos/tapa.webp', ancho: 853, alto: 1280,
      alt: 'Agustín de chico, retrato de estudio en blanco y negro',
    },
  },
  {
    tipo: 'portadilla',
    rotulo: 'Book 01',
    titulo: 'Agustín Hofmann',
    bajada: 'Modelo. Buenos Aires.',
    folio: 'Book',
  },
  {
    tipo: 'ficha',
    rotulo: 'Ficha',
    folio: 'Ficha',
    datos: [
      { campo: 'Base', valor: 'Buenos Aires, Argentina' },
      { campo: 'Pelo', valor: 'Castaño oscuro' },
      { campo: 'Altura', valor: '175 cm' },
      { campo: 'Peso', valor: '65 kg' },
      { campo: 'Ojos', valor: 'Marrones' },
      { campo: 'Talle de pantalón', valor: '42-44' },
    ],
  },
  {
    tipo: 'placa',
    nombre: 'Noche',
    pie: 'Campera de cuero, pantalón blanco a rayas',
    foto: {
      src: '/fotos/f4.webp', ancho: 1064, alto: 1400, encuadre: '50% 35%',
      alt: 'Campera de cuero negra y pantalón blanco a rayas, de noche',
    },
  },
  {
    tipo: 'placa',
    nombre: 'Blanco',
    pie: 'Camisa con puños de piel, guantes de encaje',
    foto: {
      src: '/fotos/f2.webp', ancho: 960, alto: 1280,
      alt: 'Total white: camisa con puños de piel y guantes de encaje',
    },
  },
  {
    tipo: 'placa',
    nombre: 'Casa',
    pie: 'Chomba Japan, jean holgado, zapatillas blancas',
    foto: {
      src: '/fotos/f1.webp', ancho: 960, alto: 1280, encuadre: '50% 40%',
      alt: 'Sentado en un sillón con chomba blanca y jean holgado',
    },
  },
  {
    tipo: 'placa',
    nombre: 'Espejo',
    pie: 'Campera camuflada roja, collar de cuentas',
    foto: {
      src: '/fotos/f3.webp', ancho: 960, alto: 1280, encuadre: '40% 30%',
      alt: 'Selfie en el espejo con campera camuflada roja',
    },
  },
  {
    tipo: 'contacto',
    rotulo: 'Contacto · Booking',
    email: 'agustinhofmann@gmail.com',
    nota: 'Medidas y fotos en alta, a pedido.',
    cierre: 'BUENOS AIRES · 2026',
    folio: 'Contacto',
  },
]
