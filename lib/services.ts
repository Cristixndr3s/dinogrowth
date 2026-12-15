import {
  Layout,
  Code2,
  Rocket,
  ShoppingCart,
  ShieldCheck,
  Search,
  Zap,
  Target,
  BarChart3,
  Lock
} from "lucide-react"

export type ServiceDetail = {
  slug: string
  /** Nombre corto del servicio (cajas de servicio en el blog, llms.txt). */
  title: string
  /** H1 de la página de servicio; si falta se usa `title`. */
  h1?: string
  subtitle: string
  description: string
  icon: any
  heroImage?: string
  /** "En pocas palabras": párrafos de respuesta directa (texto rastreable para Google y buscadores con IA). */
  intro?: string[]
  problems: {
    title: string
    description: string
  }[]
  solution: {
    title: string
    description: string
    points: string[]
  }
  benefits: {
    title: string
    description: string
    icon: any
  }[]
  process: {
    step: string
    title: string
    description: string
  }[]
  faqs: {
    question: string
    answer: string
  }[]
  /** Guías del blog escogidas a mano para este servicio (en orden). */
  relatedSlugs?: string[]
}

export const servicesData: Record<string, ServiceDetail> = {
  "sitios-web": {
    slug: "sitios-web",
    title: "Diseño de páginas web",
    h1: "Diseño de páginas web en Colombia, listas en 5 días hábiles",
    subtitle: "Tu página web profesional, rápida y lista para recibir clientes por WhatsApp. Desde $600.000 COP. Sin sorpresas en el precio.",
    description: "Diseñamos la página web de tu negocio en 5 días hábiles: rápida en celular, preparada para Google y con botón directo a WhatsApp. El código es tuyo al 100%.",
    icon: Layout,
    intro: [
      "Dinogrowth diseña páginas web para pequeñas y medianas empresas en Colombia. Tu sitio queda listo en 5 días hábiles, desde $600.000 COP, y el código y los accesos son tuyos al 100%.",
      "Trabajamos de forma remota con negocios de Bogotá, Medellín, Cali, Barranquilla y cualquier ciudad del país. Usamos inteligencia artificial para avanzar más rápido en el diseño y los textos, y una persona revisa cada página antes de publicarla.",
      "Cada sitio sale con lo básico bien hecho: carga rápida en celular, títulos y descripciones pensados para Google, botón de WhatsApp, formulario de contacto y medición de visitas con Google Analytics.",
    ],
    problems: [
      {
        title: "Tienes visitas, pero nadie escribe",
        description: "La página no le dice al cliente qué hacer. No hay un botón claro de WhatsApp ni un precio de referencia, y la gente se va sin contactarte."
      },
      {
        title: "Tu página tarda en abrir",
        description: "Si tarda más de 3 segundos en el celular, mucha gente cierra antes de verla. Google también lo tiene en cuenta para decidir a quién muestra."
      },
      {
        title: "Se ve como una plantilla más",
        description: "Un diseño genérico no transmite confianza. El cliente compara con tu competencia y elige al que se ve más serio."
      }
    ],
    solution: {
      title: "Cómo trabajamos tu página",
      description: "Briefing el lunes. Prototipo el miércoles. Sitio al aire el viernes.",
      points: [
        "Textos claros que explican qué vendes, a quién y cuánto cuesta empezar.",
        "Diseño pensado primero para el celular, que es donde te buscan tus clientes.",
        "Botón de WhatsApp, formulario y medición de contactos desde el primer día.",
        "Estructura lista para Google: títulos, descripciones, velocidad y mapa del sitio."
      ]
    },
    benefits: [
      {
        title: "Imagen profesional",
        description: "Tu negocio se ve serio y confiable frente a quien te encuentra por primera vez.",
        icon: Target
      },
      {
        title: "Carga rápida",
        description: "Páginas livianas que abren rápido en los celulares de tus clientes.",
        icon: Zap
      },
      {
        title: "Sabes qué funciona",
        description: "Ves cuántas personas entran y cuántas te escriben, para mejorar con datos.",
        icon: BarChart3
      }
    ],
    process: [
      {
        step: "01",
        title: "Briefing",
        description: "Nos cuentas tu negocio, tus clientes y qué quieres que hagan al entrar."
      },
      {
        step: "02",
        title: "Prototipo",
        description: "Te mostramos la propuesta de diseño y textos para que la ajustes."
      },
      {
        step: "03",
        title: "Desarrollo",
        description: "Construimos la página, la conectamos a WhatsApp y la preparamos para Google."
      },
      {
        step: "04",
        title: "Publicación",
        description: "La publicamos en tu dominio y te entregamos todos los accesos."
      }
    ],
    faqs: [
      {
        question: "¿Cuánto cuesta una página web con Dinogrowth?",
        answer: "Desde $600.000 COP, según el alcance. Antes de empezar te damos el precio cerrado, sin cobros sorpresa."
      },
      {
        question: "¿Cuánto tiempo toma hacer mi página web?",
        answer: "5 días hábiles desde que tenemos la información de tu negocio (textos básicos, logo y fotos, si las tienes)."
      },
      {
        question: "¿La página web será mía?",
        answer: "Sí. El código, el dominio y los accesos son tuyos al 100%. Si un día quieres cambiar de proveedor, te llevas todo."
      },
      {
        question: "¿Necesito tener dominio y hosting?",
        answer: "No es obligatorio tenerlos antes. Te ayudamos a escoger y configurar el dominio (.com o .com.co) y el lugar donde quedará publicada la página."
      },
      {
        question: "¿Mi página va a aparecer en Google?",
        answer: "Sale preparada para que Google la pueda leer y mostrar. Aparecer en los primeros resultados depende también de la competencia y del trabajo continuo de SEO, que es un servicio aparte."
      },
      {
        question: "¿Trabajan con negocios fuera de Bogotá?",
        answer: "Sí. Trabajamos de forma remota con negocios de cualquier ciudad de Colombia y de Latinoamérica. Todo se coordina por WhatsApp y videollamada."
      },
      {
        question: "¿Incluye mantenimiento?",
        answer: "Puedes administrar la página tú mismo. Si prefieres que nosotros nos encarguemos de cambios, copias de seguridad y actualizaciones, tenemos el servicio de webmaster."
      }
    ],
    relatedSlugs: [
      "cuanto-cuesta-pagina-web-colombia-2026",
      "cuanto-tarda-hacerse-pagina-web-profesional",
      "que-debe-tener-la-pagina-de-inicio-de-un-negocio",
      "pagina-web-con-visitas-pero-sin-clientes",
      "dominio-com-o-com-co-cual-elegir",
      "diseno-web-con-ia-que-hace-la-ia-y-que-hace-una-persona",
    ]
  },
  "software-a-la-medida": {
    slug: "software-a-la-medida",
    title: "Software a la medida",
    h1: "Software a la medida en Colombia para automatizar tu negocio",
    subtitle: "Sistemas hechos para tu forma de trabajar: menos Excel, menos tareas repetidas y la información de tu negocio en un solo lugar.",
    description: "Creamos software a la medida para pymes en Colombia: sistemas internos, automatizaciones e integraciones con inteligencia artificial. El código es tuyo al 100%.",
    icon: Code2,
    intro: [
      "Software a la medida es un programa hecho para los procesos de tu empresa, en lugar de adaptar tu empresa a un programa genérico. En Dinogrowth lo construimos para pymes de Colombia y el código queda 100% a tu nombre.",
      "Lo usamos para cosas concretas: reemplazar hojas de Excel que se vuelven inmanejables, conectar herramientas que no se hablan entre sí (facturación, inventario, WhatsApp, CRM) y automatizar tareas repetidas con inteligencia artificial.",
      "Empezamos por el proceso que más tiempo te quita, lo resolvemos primero y lo ponemos a funcionar. Después crecemos el sistema por partes, según lo que tu equipo realmente usa.",
    ],
    problems: [
      {
        title: "Todo vive en hojas de Excel",
        description: "Archivos que se duplican, versiones distintas y errores al copiar datos a mano. Cuanto más vendes, más se complica."
      },
      {
        title: "Herramientas que no se conectan",
        description: "Facturas en un lado, inventario en otro y pedidos por WhatsApp. Tu equipo pasa horas pasando información de un sistema a otro."
      },
      {
        title: "Pagas suscripciones que no se ajustan",
        description: "Usas una parte pequeña de un software caro y aun así te faltan funciones que tu negocio necesita."
      }
    ],
    solution: {
      title: "Qué construimos",
      description: "Resolvemos primero el proceso que más tiempo te quita y crecemos desde ahí.",
      points: [
        "Sistemas internos: inventario, pedidos, reservas, cotizaciones o seguimiento de clientes.",
        "Automatizaciones con inteligencia artificial para tareas repetidas (responder, clasificar, resumir).",
        "Conexión con lo que ya usas: facturación electrónica, pasarelas de pago, WhatsApp y hojas de cálculo.",
        "Tableros con los números de tu negocio actualizados, sin armar reportes a mano."
      ]
    },
    benefits: [
      {
        title: "Menos trabajo manual",
        description: "Tu equipo deja de copiar y pegar datos y se dedica a atender clientes.",
        icon: Zap
      },
      {
        title: "Decisiones con datos",
        description: "Ves ventas, pedidos e inventario al día en un solo lugar.",
        icon: BarChart3
      },
      {
        title: "Tu información, bajo control",
        description: "El sistema y los datos son tuyos; no dependes de una suscripción ajena.",
        icon: Lock
      }
    ],
    process: [
      {
        step: "01",
        title: "Entender el proceso",
        description: "Vemos cómo trabaja hoy tu equipo y dónde se pierde más tiempo."
      },
      {
        step: "02",
        title: "Plan y alcance",
        description: "Definimos la primera versión: qué hace, qué no hace y cuánto cuesta."
      },
      {
        step: "03",
        title: "Entregas por partes",
        description: "Construimos en ciclos cortos y lo pruebas con tu equipo desde temprano."
      },
      {
        step: "04",
        title: "Puesta en marcha",
        description: "Lo publicamos, capacitamos a tu equipo y ajustamos según el uso real."
      }
    ],
    faqs: [
      {
        question: "¿Qué es software a la medida?",
        answer: "Es un programa diseñado para los procesos específicos de tu empresa. A diferencia de un software de suscripción, hace exactamente lo que necesitas y el código es tuyo."
      },
      {
        question: "¿Cuánto cuesta un software a la medida en Colombia?",
        answer: "Depende de cuántas pantallas, usuarios e integraciones necesite. Te damos un precio cerrado después de entender el proceso; en el blog tenemos una guía con rangos de referencia del mercado."
      },
      {
        question: "¿El software será propiedad de mi empresa?",
        answer: "Sí. El código fuente y la propiedad intelectual son de tu empresa al 100% después de la entrega."
      },
      {
        question: "¿Se puede conectar con lo que ya uso?",
        answer: "Sí, siempre que la herramienta permita conexión (API o exportación de datos). Es común integrarlo con facturación electrónica, pasarelas de pago, WhatsApp y Google Sheets."
      },
      {
        question: "¿Cuándo conviene software a la medida y cuándo uno de suscripción?",
        answer: "Si un software del mercado cubre lo que necesitas a buen precio, úsalo. Conviene a la medida cuando tu proceso es particular, pagas varias suscripciones que no se conectan o el costo mensual crece con cada usuario."
      },
      {
        question: "¿Cómo usan la inteligencia artificial?",
        answer: "Para tareas concretas dentro del sistema: responder preguntas frecuentes, clasificar solicitudes, leer documentos o resumir información. Siempre con una persona revisando lo importante."
      }
    ],
    relatedSlugs: [
      "software-a-la-medida-colombia-cuanto-cuesta",
      "software-a-la-medida-vs-software-de-suscripcion",
      "digitalizar-procesos-de-tu-negocio-paso-a-paso",
      "tareas-de-tu-negocio-que-puedes-automatizar-con-ia",
      "chatbot-ia-whatsapp-para-negocios",
      "como-explicar-tu-proyecto-de-software-a-un-desarrollador",
    ]
  },
  "ecommerce": {
    slug: "ecommerce",
    title: "Tiendas online",
    h1: "Tienda online en Colombia: vende con PSE, Nequi y tarjeta",
    subtitle: "Tu propia tienda virtual con catálogo, carrito y pagos colombianos. Sin pagarle comisión por venta a una plataforma.",
    description: "Creamos tu tienda online con catálogo, carrito y pagos locales (PSE, Nequi, tarjetas) a través de Wompi, Bold, PayU o Mercado Pago. La tienda y el código son tuyos al 100%.",
    icon: ShoppingCart,
    intro: [
      "Dinogrowth crea tiendas online para negocios en Colombia: catálogo de productos, carrito de compras y pagos con PSE, Nequi y tarjeta a través de pasarelas locales como Wompi, Bold, PayU o Mercado Pago.",
      "Es una tienda propia: no le pagas a una plataforma una comisión por cada venta ni una mensualidad en dólares. Solo pagas la comisión de la pasarela de pagos que elijas y el hosting. El código es tuyo al 100%.",
      "Funciona junto con tu WhatsApp e Instagram: puedes compartir el link de cada producto, cobrar con link de pago y recibir los pedidos ordenados en un solo lugar.",
    ],
    problems: [
      {
        title: "Vendes por chat y todo es manual",
        description: "Respondes precios uno por uno, confirmas pagos por foto y anotas pedidos en una libreta. Así no puedes atender más clientes."
      },
      {
        title: "La gente deja el carrito",
        description: "Pagos difíciles, costos de envío que aparecen al final o una tienda lenta hacen que el cliente se arrepienta antes de pagar."
      },
      {
        title: "Comisiones que se comen tu margen",
        description: "Algunas plataformas cobran mensualidad en dólares y, con pasarelas externas, un porcentaje adicional por cada venta."
      }
    ],
    solution: {
      title: "Qué incluye tu tienda",
      description: "Lo necesario para vender en Colombia desde el primer día.",
      points: [
        "Pagos con PSE, Nequi y tarjetas a través de Wompi, Bold, PayU o Mercado Pago.",
        "Catálogo fácil de actualizar, con fotos, precios, tallas o variantes.",
        "Costos de envío claros desde el carrito y opción de integrar transportadoras nacionales.",
        "Links por producto para compartir en WhatsApp e Instagram."
      ]
    },
    benefits: [
      {
        title: "Vendes a cualquier hora",
        description: "El cliente compra y paga sin esperar a que le respondas el chat.",
        icon: Target
      },
      {
        title: "Menos trabajo manual",
        description: "Los pedidos y pagos llegan ordenados, sin revisar comprobantes por foto.",
        icon: Zap
      },
      {
        title: "Lista para temporadas altas",
        description: "Preparada para picos como Black Friday, Navidad o los días sin IVA.",
        icon: BarChart3
      }
    ],
    process: [
      {
        step: "01",
        title: "Catálogo",
        description: "Organizamos tus productos, categorías, precios y variantes."
      },
      {
        step: "02",
        title: "Pagos y envíos",
        description: "Conectamos la pasarela de pagos y definimos las zonas y costos de envío."
      },
      {
        step: "03",
        title: "Diseño de la tienda",
        description: "Construimos una tienda rápida en celular y fácil de comprar."
      },
      {
        step: "04",
        title: "Pruebas y lanzamiento",
        description: "Hacemos compras de prueba reales antes de abrir la tienda al público."
      }
    ],
    faqs: [
      {
        question: "¿Cuánto cuesta una tienda online en Colombia con Dinogrowth?",
        answer: "Desde $600.000 COP, según el número de productos y funciones. Te damos un precio cerrado antes de empezar."
      },
      {
        question: "¿Con qué pasarelas de pago trabajan?",
        answer: "Con las principales de Colombia: Wompi, Bold, PayU y Mercado Pago. Con ellas recibes pagos por PSE, Nequi y tarjetas débito y crédito."
      },
      {
        question: "¿Qué significa una tienda online sin comisiones?",
        answer: "Que no le pagas a una plataforma un porcentaje por cada venta ni una mensualidad por usar su sistema. La pasarela de pagos sí cobra su comisión por transacción; esa la paga cualquier tienda."
      },
      {
        question: "¿Cómo se manejan los envíos?",
        answer: "Puedes cobrar tarifas fijas por ciudad o integrar transportadoras nacionales que calculan el costo y generan la guía."
      },
      {
        question: "¿Puedo seguir vendiendo por WhatsApp e Instagram?",
        answer: "Sí. La tienda se vuelve tu catálogo central: compartes el link de cada producto en el chat o en tus historias y el cliente paga ahí mismo."
      },
      {
        question: "¿Es mejor Shopify o una tienda propia?",
        answer: "Shopify sirve para arrancar rápido, pero cobra mensualidad en dólares y una comisión extra si usas una pasarela externa. Una tienda propia tiene un costo inicial y luego no paga comisión a la plataforma. En el blog tenemos la comparación completa."
      },
      {
        question: "¿Necesito facturación electrónica para vender en línea?",
        answer: "Si estás obligado a facturar ante la DIAN, también debes hacerlo por las ventas en línea. La tienda se puede conectar con tu proveedor de facturación electrónica."
      }
    ],
    relatedSlugs: [
      "como-crear-una-tienda-online-en-colombia",
      "pasarelas-de-pago-en-colombia-comparadas",
      "tienda-online-sin-comisiones-que-significa",
      "shopify-vs-tienda-propia-colombia",
      "envios-para-tiendas-online-en-colombia",
      "vender-por-whatsapp-con-catalogo-y-link-de-pago",
    ]
  },
  "mvp": {
    slug: "mvp",
    title: "Desarrollo de MVP",
    h1: "Desarrollo de MVP en Colombia: tu idea funcionando en 15 a 30 días",
    subtitle: "Construimos la primera versión de tu app o plataforma para que la prueben clientes reales antes de invertir de más.",
    description: "Desarrollamos el MVP de tu idea en 15 a 30 días: solo las funciones necesarias para validar con usuarios reales, sobre una base que puede crecer. El código es tuyo al 100%.",
    icon: Rocket,
    intro: [
      "Un MVP (producto mínimo viable) es la primera versión de tu app o plataforma con lo justo para que clientes reales la usen y te digan si vale la pena seguir invirtiendo.",
      "En Dinogrowth desarrollamos MVPs para emprendedores y empresas en Colombia. Según la complejidad, tienes una versión funcionando en 15 a 30 días, y el código es tuyo al 100%.",
      "Te ayudamos a decidir qué entra en la primera versión y qué puede esperar. Así gastas menos, lanzas antes y aprendes de usuarios reales en lugar de suponer.",
    ],
    problems: [
      {
        title: "Meses planeando sin lanzar",
        description: "La idea se queda en presentaciones y documentos mientras otros salen al mercado primero."
      },
      {
        title: "Presupuesto en funciones que nadie usa",
        description: "Construir todo de una vez es caro y muchas funciones resultan innecesarias cuando llegan los usuarios."
      },
      {
        title: "Una base que no aguanta crecer",
        description: "Algunos prototipos rápidos hay que rehacerlos completos cuando llegan más usuarios."
      }
    ],
    solution: {
      title: "Cómo construimos tu MVP",
      description: "Primero lo que genera valor para el usuario; lo demás, cuando los datos lo justifiquen.",
      points: [
        "Definición de la función principal y de lo que queda para después.",
        "Prototipo navegable para validar el flujo antes de programar.",
        "Tecnología moderna (Next.js, Supabase, Vercel) que permite crecer sin rehacer todo.",
        "Medición de uso desde el lanzamiento para decidir el siguiente paso con datos."
      ]
    },
    benefits: [
      {
        title: "Lanzas en semanas",
        description: "Una versión funcional en 15 a 30 días para empezar a aprender de usuarios reales.",
        icon: Zap
      },
      {
        title: "Inviertes lo necesario",
        description: "Pagas por las funciones que validan tu idea, no por una lista de deseos.",
        icon: BarChart3
      },
      {
        title: "Base que puede crecer",
        description: "El MVP se amplía por partes; no hay que empezar de cero si funciona.",
        icon: Code2
      }
    ],
    process: [
      {
        step: "01",
        title: "Definición",
        description: "Identificamos el problema, el usuario y la función principal."
      },
      {
        step: "02",
        title: "Prototipo",
        description: "Diseñamos las pantallas y validamos el flujo contigo."
      },
      {
        step: "03",
        title: "Desarrollo",
        description: "Programamos la primera versión con entregas que puedes probar."
      },
      {
        step: "04",
        title: "Lanzamiento",
        description: "La publicamos, medimos el uso y definimos la siguiente etapa."
      }
    ],
    faqs: [
      {
        question: "¿Qué es un MVP?",
        answer: "Es la versión más simple de tu producto que ya resuelve el problema principal de tus usuarios. Sirve para validar la idea con clientes reales antes de invertir en todo."
      },
      {
        question: "¿Qué tan rápido pueden lanzar un MVP?",
        answer: "Según la complejidad, entre 15 y 30 días para tener una versión funcional lista para usuarios."
      },
      {
        question: "¿Cuánto cuesta desarrollar un MVP o una app en Colombia?",
        answer: "Depende de las funciones, los tipos de usuario y las integraciones. Te damos un precio cerrado después de definir el alcance; en el blog tenemos una guía con rangos de referencia."
      },
      {
        question: "¿El MVP servirá cuando el negocio crezca?",
        answer: "Sí. Lo construimos con tecnología que permite agregar funciones y usuarios por etapas, sin rehacer el producto desde cero."
      },
      {
        question: "¿El código es mío?",
        answer: "Sí, el código y los accesos son tuyos al 100%."
      },
      {
        question: "¿Me ayudan a definir la idea?",
        answer: "Sí. Te ayudamos a decidir qué entra en la primera versión y a explicar tu proyecto en términos que se puedan construir."
      }
    ],
    relatedSlugs: [
      "que-es-un-mvp-como-validar-tu-idea",
      "cuanto-cuesta-desarrollar-una-app-en-colombia",
      "como-explicar-tu-proyecto-de-software-a-un-desarrollador",
      "software-a-la-medida-vs-software-de-suscripcion",
      "sistema-de-reservas-en-linea-para-tu-negocio",
      "digitalizar-procesos-de-tu-negocio-paso-a-paso",
    ]
  },
  "webmaster": {
    slug: "webmaster",
    title: "Servicio de webmaster",
    h1: "Servicio de webmaster en Colombia: mantenimiento web mensual",
    subtitle: "Tú te enfocas en tu negocio, nosotros en que tu tecnología nunca falle.",
    description: "Servicio de webmaster para pymes en Colombia: copias de seguridad, actualizaciones, seguridad, velocidad y cambios en tu página web cada mes, con reporte de lo que se hizo.",
    icon: ShieldCheck,
    intro: [
      "Un webmaster es la persona que mantiene tu página web funcionando: la actualiza, la protege, hace copias de seguridad y aplica los cambios que necesitas. Con Dinogrowth tienes ese servicio cada mes, sin contratar a alguien de planta.",
      "Trabajamos de forma remota con negocios de toda Colombia. Revisamos que tu sitio esté en línea, rápido y seguro, y te enviamos un reporte con lo que hicimos.",
      "Sirve para páginas que hicimos nosotros y también para sitios existentes, por ejemplo en WordPress. Antes de empezar revisamos el estado de tu página y te decimos qué hay que corregir.",
    ],
    problems: [
      {
        title: "Tu página se cae y no te enteras",
        description: "Te das cuenta cuando un cliente te avisa. Mientras tanto, pierdes contactos y ventas."
      },
      {
        title: "Actualizaciones que dañan todo",
        description: "Un plugin o tema actualizado sin cuidado rompe el diseño o el formulario de contacto."
      },
      {
        title: "Cambios que nadie hace",
        description: "Precios, fotos o textos desactualizados porque no tienes tiempo ni a quién pedírselo."
      }
    ],
    solution: {
      title: "Qué incluye el servicio de webmaster",
      description: "Revisamos y cuidamos tu página cada mes para que no tengas que pensar en ella.",
      points: [
        "Monitoreo de disponibilidad con alertas si tu página deja de responder.",
        "Copias de seguridad periódicas guardadas fuera de tu servidor.",
        "Actualizaciones controladas de plugins, temas y dependencias.",
        "Cambios de textos, fotos y precios incluidos en tu plan, más un reporte mensual."
      ]
    },
    benefits: [
      {
        title: "Tranquilidad",
        description: "Alguien vigila tu página y actúa si algo falla.",
        icon: Lock
      },
      {
        title: "Página rápida siempre",
        description: "Tu sitio se mantiene liviano y rápido, como el día que se publicó.",
        icon: Zap
      },
      {
        title: "Cambios sin enredos",
        description: "Pides el cambio por WhatsApp y nosotros lo hacemos.",
        icon: Target
      }
    ],
    process: [
      {
        step: "01",
        title: "Revisión inicial",
        description: "Evaluamos seguridad, velocidad y estado técnico de tu página."
      },
      {
        step: "02",
        title: "Puesta a punto",
        description: "Corregimos lo urgente y configuramos copias de seguridad y monitoreo."
      },
      {
        step: "03",
        title: "Mantenimiento mensual",
        description: "Actualizaciones, revisiones y los cambios que nos pidas."
      },
      {
        step: "04",
        title: "Reporte",
        description: "Cada mes te contamos qué hicimos y cómo está tu página."
      }
    ],
    faqs: [
      {
        question: "¿Qué hace un webmaster?",
        answer: "Mantiene tu página web funcionando y al día: seguridad, copias de seguridad, actualizaciones, velocidad y cambios de contenido."
      },
      {
        question: "¿Qué incluye el servicio de webmaster de Dinogrowth?",
        answer: "Monitoreo, copias de seguridad, actualizaciones, revisión de velocidad, un tiempo mensual para cambios de contenido y un reporte de lo que se hizo."
      },
      {
        question: "¿Cuánto cuesta el mantenimiento de una página web?",
        answer: "Depende del tamaño del sitio y de cuántos cambios necesitas al mes. Te damos un plan con precio fijo mensual; en el blog tenemos una guía con lo que suele incluir y costar en Colombia."
      },
      {
        question: "¿Qué pasa si mi página se cae?",
        answer: "El monitoreo nos avisa y revisamos la causa para restaurarla. Si hace falta, recuperamos la última copia de seguridad."
      },
      {
        question: "¿Pueden mantener una página que no hicieron ustedes?",
        answer: "Sí, incluidas páginas en WordPress. Primero hacemos una revisión para saber en qué estado está y qué hay que corregir."
      },
      {
        question: "¿Puedo pedir cambios de textos o fotos?",
        answer: "Sí. Los planes incluyen un tiempo mensual para que nos pidas ajustes por WhatsApp y nosotros los hagamos."
      }
    ],
    relatedSlugs: [
      "que-es-un-webmaster-y-cuando-lo-necesita-tu-negocio",
      "mantenimiento-de-pagina-web-que-incluye-y-cuanto-cuesta",
      "pagina-web-lenta-como-medir-y-mejorar-la-velocidad",
      "hosting-que-es-y-cual-necesita-tu-negocio",
      "correo-corporativo-con-tu-dominio",
      "redisenar-tu-web-sin-perder-posiciones-en-google",
    ]
  },
  "seo": {
    slug: "seo",
    title: "Posicionamiento web (SEO)",
    h1: "Posicionamiento web en Colombia: aparece en Google cuando te buscan",
    subtitle: "Consultoría y trabajo SEO para que tu negocio aparezca en Google, Google Maps y en las respuestas de herramientas de IA como ChatGPT.",
    description: "Posicionamiento web (SEO) para pymes en Colombia: revisión técnica, contenido, SEO local en Google Maps y reportes mensuales con datos de Search Console. Sin promesas falsas de primer lugar.",
    icon: Search,
    intro: [
      "El posicionamiento web (SEO) es el trabajo para que tu negocio aparezca en Google cuando alguien busca lo que vendes, sin pagar por cada clic. En Dinogrowth lo hacemos para pymes en Colombia, con negocios en Bogotá, Medellín, Cali y otras ciudades.",
      "Trabajamos tres frentes: la parte técnica de tu página (velocidad, estructura, indexación), el contenido que responde lo que tus clientes buscan y el SEO local para aparecer en Google Maps en tu ciudad. También puede cubrir la visibilidad en herramientas de IA como ChatGPT, Gemini o Perplexity.",
      "El SEO es de mediano plazo: los primeros cambios suelen notarse alrededor del tercer mes y los resultados sólidos a partir del sexto. Nadie puede garantizar el primer lugar en Google; lo que sí te mostramos cada mes son datos reales de Search Console y Google Analytics.",
    ],
    problems: [
      {
        title: "No apareces cuando te buscan",
        description: "Tus clientes buscan tu servicio en Google y encuentran a tu competencia. Tu página no aparece en la primera página o ni siquiera está indexada."
      },
      {
        title: "Dependes de la pauta",
        description: "Cuando dejas de pagar anuncios en Google o Meta, los contactos se detienen. No tienes un canal propio que siga trabajando."
      },
      {
        title: "Tienes contenido que nadie encuentra",
        description: "Escribiste un blog o textos en tu página, pero no responden lo que la gente busca y Google no los muestra."
      }
    ],
    solution: {
      title: "Qué incluye el posicionamiento SEO",
      description: "Trabajo mensual medido con datos de Google, no con promesas.",
      points: [
        "Revisión técnica: indexación, velocidad, estructura y errores en Google Search Console.",
        "Investigación de palabras clave: qué buscan tus clientes en Colombia y con qué intención.",
        "Contenido y optimización de páginas para responder esas búsquedas, también en herramientas de IA.",
        "SEO local: perfil de empresa en Google Maps, reseñas y presencia en tu ciudad."
      ]
    },
    benefits: [
      {
        title: "Clientes que ya te están buscando",
        description: "Llegan personas que buscan lo que vendes, sin pagar por cada clic.",
        icon: Zap
      },
      {
        title: "Más confianza",
        description: "Aparecer en Google y en Maps con buenas reseñas hace que te elijan antes.",
        icon: Target
      },
      {
        title: "Resultados medibles",
        description: "Cada mes ves impresiones, clics y contactos que llegan desde Google.",
        icon: BarChart3
      }
    ],
    process: [
      {
        step: "01",
        title: "Diagnóstico",
        description: "Revisamos tu página, tu competencia y lo que buscan tus clientes."
      },
      {
        step: "02",
        title: "Correcciones técnicas",
        description: "Arreglamos lo que impide que Google lea y muestre tu página."
      },
      {
        step: "03",
        title: "Contenido y SEO local",
        description: "Mejoramos tus páginas, publicamos contenido útil y trabajamos Google Maps."
      },
      {
        step: "04",
        title: "Medición mensual",
        description: "Reporte con datos de Search Console y Analytics, y ajustes según los resultados."
      }
    ],
    faqs: [
      {
        question: "¿Qué es el posicionamiento web o SEO?",
        answer: "Es el conjunto de mejoras en tu página y tu presencia en internet para que Google te muestre cuando alguien busca lo que ofreces, sin pagar por cada clic."
      },
      {
        question: "¿Cuánto tiempo tarda en verse el resultado?",
        answer: "El SEO es de mediano plazo. Los primeros cambios suelen notarse alrededor del tercer mes, con resultados sólidos a partir del sexto mes."
      },
      {
        question: "¿Cuánto cuesta el posicionamiento web en Colombia?",
        answer: "Depende de la competencia de tu sector, el número de ciudades y cuánto contenido se necesita. Te damos un plan mensual con precio fijo después del diagnóstico; en el blog tenemos una guía con rangos de referencia del mercado."
      },
      {
        question: "¿Garantizan el primer lugar en Google?",
        answer: "No. Nadie puede garantizar el primer lugar, y quien lo promete no está siendo honesto. Lo que sí hacemos es mostrarte cada mes el avance con datos reales de Google."
      },
      {
        question: "¿Hacen SEO local en Bogotá, Medellín y otras ciudades?",
        answer: "Sí. Trabajamos de forma remota con negocios de cualquier ciudad de Colombia y optimizamos tu perfil de empresa en Google Maps para las búsquedas de tu zona."
      },
      {
        question: "¿Qué diferencia hay entre SEO y Google Ads?",
        answer: "Con Google Ads pagas por cada clic y el tráfico se detiene cuando dejas de pagar. El SEO tarda más en arrancar, pero el tráfico sigue llegando sin pagar por clic. Muchas empresas combinan ambos."
      },
      {
        question: "¿Pueden ayudarme a aparecer en ChatGPT o en las respuestas con IA de Google?",
        answer: "Sí. El trabajo de SEO también puede cubrir la visibilidad en herramientas de IA: contenido con respuestas claras, datos estructurados y una buena reputación en internet."
      }
    ],
    relatedSlugs: [
      "posicionamiento-web-en-colombia-cuanto-cuesta",
      "cuanto-tarda-el-seo-en-dar-resultados",
      "como-elegir-una-agencia-seo-en-colombia",
      "por-que-negocio-no-aparece-en-google",
      "como-posicionar-tu-negocio-en-tu-ciudad",
      "como-aparecer-en-chatgpt-gemini-perplexity",
    ]
  }
}
