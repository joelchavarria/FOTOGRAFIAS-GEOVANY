export type Package = {
  name: string
  price: number
  duration: string
  includes: string[]
  note?: string
}

type Question = { question: string; answer: string }

type Service = {
  title: string
  label: string
  subtitle: string
  intro: string
  currency: string
  year?: string
  cover: string
  packages: Package[]
  questions: Question[]
}

const ceremony = ['Cobertura de ceremonia', 'Cobertura de recepción']
const unlimited = 'Fotografías digitales ilimitadas'
const usb = 'Memoria USB'
const online = 'Galería en línea'
const videoExtra = 'Consulta por cobertura de video con costo adicional.'
const quinceEvent = ['Cobertura de la misa', 'Cobertura de la recepción', online]
const quincePreparations = ['Preparativos de la quinceañera', ...quinceEvent]
const edited = (count: number) => `${count} fotos digitales editadas y retocadas`
const printed = (count: number) => `${count} fotos impresas de 6 × 8`

export const services = {
  bodas: {
    title: 'Fotografía de bodas',
    label: 'Bodas',
    subtitle: 'Ceremonia y celebración',
    intro: 'Desde los preparativos hasta el último baile, estos paquetes cubren los detalles, las emociones y los momentos espontáneos de su boda.',
    currency: 'US$',
    year: '2026',
    cover: '707281873/GEO03438-e4045854-2500.jpg',
    packages: [
      { name: 'Standard', price: 350, duration: '3 horas', includes: [...ceremony, printed(15), unlimited], note: `Ideal para bodas civiles. ${videoExtra}` },
      { name: 'Superior', price: 500, duration: '4 horas', includes: [...ceremony, printed(20), unlimited, usb], note: videoExtra },
      { name: 'Deluxe', price: 800, duration: '6 horas', includes: ['Sesión preboda', 'Reel para redes sociales', 'Cobertura de los preparativos', ...ceremony, online, printed(30), usb, unlimited], note: videoExtra },
      { name: 'Golden', price: 1200, duration: '10 horas', includes: ['Sesión preboda con reel', 'Cobertura de los preparativos', ...ceremony, online, '40 fotos impresas', 'Video cinemático de 3 a 7 minutos', usb, 'Video de 20 minutos'] },
    ],
    questions: [
      { question: '¿Es necesaria una reunión?', answer: 'Agendaremos una reunión para conocer lo que han planeado, coordinar la cobertura del día de la boda y firmar el contrato.' },
      { question: '¿Con cuánta anticipación debemos reservar?', answer: 'De preferencia, entre uno y dos meses antes de la boda.' },
      { question: '¿Cómo se realiza el pago?', answer: 'Se paga el 30 % al firmar el contrato. El saldo se completa una semana antes de la boda.' },
      { question: '¿Cuándo entregas las fotografías?', answer: 'En un máximo de siete días hábiles después de la boda. Enviaré un enlace a la galería en línea con las fotografías tomadas durante el tiempo de cobertura contratado.' },
      { question: '¿En qué zonas aplican estos precios?', answer: 'Las tarifas se aplican en Granada, Masaya y Managua. Para otros departamentos se añaden viáticos de transporte y hospedaje cuando corresponda.' },
    ],
  },
  'pre-xv': {
    title: 'Sesiones Pre XV',
    label: 'Pre XV',
    subtitle: 'Sesiones de retrato antes del evento',
    intro: 'Una sesión antes de la fiesta, en la locación que más te guste. Te acompaño y te guío durante la sesión para que las fotos reflejen tu personalidad.',
    currency: '$',
    year: undefined,
    cover: 'x7PQJrr/_A746628-a07fced1-2500.jpg',
    packages: [
      { name: 'Little XV', price: 80, duration: '1 hora', includes: [edited(15), 'Locación en Granada'] },
      { name: 'Mis XV', price: 150, duration: '1½ horas', includes: [edited(30), 'Locación en Granada'] },
      { name: 'Super XV #1', price: 200, duration: '2 horas', includes: [edited(50), 'Acceso a Hotel Real La Merced', 'Locación en Granada'] },
      { name: 'Super XV #2', price: 220, duration: '2 horas', includes: [edited(50), 'Acceso a Hotel Granada', 'Locación en Granada'] },
      { name: 'Lake XV', price: 300, duration: '3 horas', includes: [edited(50), 'Acceso a Hotel Reith Lake', 'Transporte en lancha', 'Locación en las Isletas de Granada'] },
      { name: 'Rancho XV', price: 300, duration: '2½ horas', includes: [edited(30), 'Acceso a Rancho RC', 'Acceso a un caballo', 'Locación en Veracruz, Managua'] },
      { name: 'Selva Negra XV', price: 400, duration: '2 horas', includes: [edited(40), 'Locación en Selva Negra'] },
    ],
    questions: [
      { question: '¿Cómo se reserva la sesión?', answer: 'Con un 50 % de anticipo. El resto se paga al finalizar la sesión.' },
      { question: '¿Con cuánta anticipación debo reservar?', answer: 'Entre una y dos semanas antes de la fecha de la sesión.' },
      { question: '¿Cuándo se entregan las fotos?', answer: 'Entre tres y cinco días después de la sesión.' },
      { question: '¿Tendré ayuda para posar?', answer: 'Sí. Durante toda la sesión te guiaré con poses, expresiones, movimientos e ideas creativas. Puedes llegar sin experiencia y disfrutar la sesión a tu ritmo.' },
      { question: '¿Hay viáticos?', answer: 'Se aplican viáticos fuera de Granada, Masaya y Managua centro. Consulta las tarifas al reservar.' },
    ],
  },
  'xv-anos': {
    title: 'Fiestas de XV años',
    label: 'XV años',
    subtitle: 'De la misa a la recepción',
    intro: 'Cobertura de la celebración de quince años. Elige el tiempo de cobertura y los recuerdos que quieres recibir, desde la galería digital hasta fotos impresas y video.',
    currency: '$',
    year: '2026',
    cover: '9veEnDG/_A747582-e8c24191-2500.jpg',
    packages: [
      { name: 'Little XV', price: 350, duration: '3 horas', includes: quinceEvent },
      { name: 'Mis XV', price: 500, duration: '4 horas', includes: [...quinceEvent, printed(20)] },
      { name: 'Super XV', price: 750, duration: '7 horas', includes: [...quincePreparations, printed(30), 'Sesión Pre XV', usb] },
      { name: 'Princess XV', price: 1000, duration: '10 horas', includes: [...quincePreparations, 'Reel para redes sociales', printed(50), 'Sesión Pre XV', 'Video de 10 minutos', usb] },
      { name: 'Premium XV', price: 1250, duration: '10 horas', includes: [...quincePreparations, 'Reel para redes sociales', printed(60), 'Sesión Pre XV', 'Video resumen', 'Video de 20 minutos', usb, 'Impresión en lienzo de 80 × 60'] },
    ],
    questions: [],
  },
} satisfies Record<string, Service>

export type ServiceSlug = keyof typeof services

export const serviceSlugs = Object.keys(services) as ServiceSlug[]

export function isServiceSlug(value: string): value is ServiceSlug {
  return Object.hasOwn(services, value)
}

const priceFormatter = new Intl.NumberFormat('es-NI', { useGrouping: 'always' })

export function priceText(amount: number, currency: string) {
  return `${currency}${priceFormatter.format(amount)}`
}

export function whatsapp(message?: string) {
  const text = message ?? 'Hola, Geovanny. Me gustaría consultar disponibilidad para una sesión o un evento.'
  return `https://wa.me/50588024793?text=${encodeURIComponent(text)}`
}

export const instagramProfile = 'https://www.instagram.com/geovanny_fotografia/'
