import type { Dict } from "../en";

export const es: Dict = {
  nav: {
    features: "Funciones",
    skillTree: "Árbol de habilidades",
    progress: "Progreso",
    faq: "Preguntas",
    getTheApp: "Obtener la app",
    downloadTheApp: "Descargar la app",
    lightMode: "Modo claro",
    darkMode: "Modo oscuro",
    language: "Idioma",
    back: "Volver",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  moves: {
    pullUp: "Dominada",
    muscleUp: "Muscle-up",
    frontLever: "Front lever",
    pistolSquat: "Sentadilla pistol",
    handstand: "Vertical de brazos",
    dragonFlag: "Dragon flag",
    plancheLean: "Inclinación de plancha",
    lSit: "L-sit",
    nordicCurl: "Curl nórdico",
    archerPushUp: "Flexión de arquero",
    humanFlag: "Bandera humana",
    hollowBody: "Hollow body",
    pushUp: "Flexión",
    pikePushUp: "Flexión pica",
    hollowBodyHold: "Agarre hollow body",
    dip: "Fondo en paralelas",
  },
  hero: {
    badge: "El registro de entrenamiento de calistenia",
    titleLine1: "Cada repetición, registrada.",
    titleLine2: "Cada habilidad, desbloqueada.",
    body: "Calistify convierte el entrenamiento con el peso del cuerpo en un registro que se puede leer. Anota una sesión en menos de un minuto, mira caer tus récords personales sin esfuerzo y avanza por un árbol de habilidades desde tu primera dominada hasta el front lever.",
    ctaPrimary: "Obtener la app",
    ctaSecondary: "Ver el árbol de habilidades",
    fact1: "+120 ejercicios",
    fact2: "Récords automáticos",
    fact3: "Árbol de 24 habilidades",
    today: "Hoy",
    sessionName: "Empuje + Core",
    inProgress: "En curso",
    duration: "Duración",
    minutesShort: "min",
    records: "Récords",
    prsCount: "3 PR",
    streak: "Racha",
    daysCount: "días",
    pullUpPr: "PR de dominada",
    repsShort: "reps",
  },
  features: {
    eyebrow: "Funciones",
    title: "Hecho para cómo entrena realmente un atleta de calistenia",
    description:
      "Fuerza sin barra significa que los números se pierden fácil. Calistify guarda cada repetición, agarre y progresión en un solo lugar.",
    items: [
      {
        title: "Registra una sesión en 60 segundos",
        body: "Elige el ejercicio, toca las series, listo. Repeticiones, aguantes y peso añadido viven en una sola fila — sin hojas de cálculo, sin adivinanzas.",
      },
      {
        title: "Los récords se actualizan solos",
        body: "Cada serie se puntúa al momento de guardar. Cuando una cifra supera tu mejor marca, Calistify estampa el PR y conserva el valor anterior para ver la diferencia.",
      },
      {
        title: "Un árbol de habilidades, no una lista",
        body: "Cinco rutas, veinticuatro habilidades, cada una con un estándar real. Marca lo que estás entrenando y mira cómo el árbol se va llenando.",
      },
      {
        title: "Progreso que sí se puede leer",
        body: "Volumen semanal, rachas y mejores marcas por ejercicio en un panel tranquilo — suficiente señal para ajustar el siguiente bloque.",
      },
      {
        title: "Hecho para la barra, no para el escritorio",
        body: "Objetivos grandes para tocar, entrada con una sola mano y un diseño que sobrevive a un móvil apoyado contra una botella.",
      },
      {
        title: "Tu registro sigue siendo tuyo",
        body: "Sin muro, sin seguidores, sin juego de comparaciones. Solo tu historial de entrenamiento, guardado en tu cuenta y fácil de releer.",
      },
    ],
    steps: [
      {
        title: "Registra el trabajo",
        body: "Fecha, ejercicios, series. Calistify aparta la interfaz del medio para que la sesión quede anotada antes de que bajes pulsaciones.",
      },
      {
        title: "Mira las cifras",
        body: "Volumen, rachas y récords personales se recalculan al guardar. Siempre sabrás si el bloque está funcionando.",
      },
      {
        title: "Desbloquea la habilidad",
        body: "Cuando se cumpla un estándar, mueve el nodo a dominado y el siguiente escalón de la progresión se abre ante ti.",
      },
    ],
  },
  skills: {
    eyebrow: "Árbol de habilidades",
    title: "Cinco rutas desde la primera repetición hasta la habilidad completa",
    description:
      "Cada ruta es una escalera de estándares que sí puedes probar. Entrena el nodo que tienes delante — Calistify guarda el estado de todo el árbol.",
    progression: (name: string) => `Progresión de ${name}`,
    tierLadder: (n: number) => `Escalera de ${n} niveles`,
    mastered: "Dominada",
    inTraining: "En entrenamiento",
    locked: "Bloqueada",
    tracks: {
      push: {
        name: "Empuje",
        description: "Desde el suelo hasta la plancha completa.",
        skills: {
          pushup: { name: "Flexión", cue: "3 × 20 repeticiones limpias" },
          "diamond-pushup": { name: "Flexión diamante", cue: "3 × 15 dominada de tríceps" },
          "archer-pushup": { name: "Flexión de arquero", cue: "3 × 8 por lado" },
          "pseudo-planche": { name: "Flexión de plancha pseudoplanche", cue: "Inclínate hacia delante, caderas altas" },
          planche: { name: "Plancha completa", cue: "Cuerpo recto, flotando" },
        },
      },
      pull: {
        name: "Tirón",
        description: "Trabajo de barra hasta el front lever.",
        skills: {
          "dead-hang": { name: "Colgada muerta", cue: "60 s pasiva → activa" },
          pullup: { name: "Dominada", cue: "3 × 10 repeticiones estrictas" },
          "chest-to-bar": { name: "Dominada pecho a barra", cue: "Explosiva hasta el esternón" },
          "muscle-up": { name: "Muscle-up", cue: "Transición sin kip" },
          "front-lever": { name: "Front lever", cue: "Cuerpo horizontal, brazos bloqueados" },
        },
      },
      handstand: {
        name: "Vertical",
        description: "Equilibrio y después presión.",
        skills: {
          "wall-plank": { name: "Plancha de pared", cue: "Hombros alineados" },
          "wall-handstand": { name: "Vertical de pared", cue: "Pecho a la pared, 30 s" },
          "heel-pull": { name: "Despegues de talón", cue: "Encuentra el punto de equilibrio" },
          "free-handstand": { name: "Vertical libre", cue: "20 s sin ayuda" },
          hspu: { name: "Flexión en vertical", cue: "Rango completo contra la pared" },
        },
      },
      core: {
        name: "Core",
        description: "Posiciones hollow que sostienen cada habilidad.",
        skills: {
          "hollow-body": { name: "Hollow body", cue: "30 s, espalda plana" },
          "l-sit": { name: "L-sit", cue: "20 s fuera de las barras" },
          "leg-raise": { name: "Elevación de piernas colgado", cue: "Pies a la barra, controlado" },
          "dragon-flag": { name: "Dragon flag", cue: "8 negativas lentas" },
          "v-sit": { name: "V-sit", cue: "Pies por encima de la cabeza" },
        },
      },
      legs: {
        name: "Piernas",
        description: "Fuerza a una pierna, control al aterrizar.",
        skills: {
          squat: { name: "Sentadilla", cue: "3 × 30 repeticiones a tempo" },
          "split-squat": { name: "Sentadilla búlgara", cue: "3 × 12 por pierna" },
          "shrimp-squat": { name: "Sentadilla camarón", cue: "3 × 8 por pierna" },
          "pistol-squat": { name: "Sentadilla pistol", cue: "3 × 5 a cada lado" },
          "nordic-curl": { name: "Curl nórdico", cue: "5 repeticiones estrictas, rango completo" },
        },
      },
    },
  },
  progress: {
    eyebrow: "Progreso",
    title: "Fuerza que puedes ver acumularse",
    description:
      "Calistify puntúa cada serie al instante de guardarla y luego acumula el trabajo en volumen semanal, rachas y mejores marcas por ejercicio.",
    stats: [
      { label: "Volumen semanal", suffix: "reps" },
      { label: "Racha actual", suffix: "días" },
      { label: "Sesiones registradas", suffix: "total" },
    ],
    chartTitle: "Volumen semanal",
    chartSubtitle: "Reps puntuadas totales, últimas 12 semanas",
    units: { reps: "reps", sec: "seg", perLeg: "por pierna" },
    when: { thisWeek: "Esta semana", lastWeek: "La semana pasada", twoWeeksAgo: "Hace 2 semanas" },
  },
  manifesto: {
    eyebrow: "El método",
    title: "La gravedad es el único equipo que necesitas.",
    subtitle:
      "Todo lo demás es llevar la cuenta — y eso debería tomar menos de un minuto.",
    body: "La calistenia premia la paciencia durante meses, no minutos. Calistify existe para que la medición nunca estorbe el entrenamiento: anota la serie, mira moverse la cifra y vuelve a empezar.",
    principles: [
      {
        title: "Progresivo, no aleatorio",
        body: "El mismo ejercicio, un poco más duro cada semana. Calistify mantiene el hilo para que nunca empieces de cero desde la memoria.",
      },
      {
        title: "Estándares, no sensaciones",
        body: "Una habilidad o se tiene o no se tiene. Cada nodo del árbol lleva un número que puedes probar cualquier día.",
      },
      {
        title: "La constancia se acumula",
        body: "Una sesión son datos, veinte son una tendencia. La racha y la curva de volumen existen para mantenerte honesto.",
      },
    ],
  },
  compare: {
    eyebrow: "Por qué Calistify",
    title: "Un cuaderno recuerda. Calistify calcula.",
    description:
      "El papel es un buen lugar donde escribir. Solo que no puede decirte cuándo una cifra es récord personal — ni a qué suman tus últimas ocho semanas.",
    notebookTitle: "Un cuaderno corriente",
    calistifyTitle: "Calistify",
    notebookItems: [
      "Un PR solo cuenta si recuerdas la cifra de ayer",
      "El volumen y las tendencias no viven en ninguna parte",
      "Los estándares de habilidad se quedan en tu cabeza",
      "Encontrar la sesión del mes pasado significa pasar páginas",
      "Nada nota que te saltas una semana",
    ],
    calistifyItems: [
      "Cada serie se puntúa contra tu mejor marca guardada — automáticamente",
      "Volumen semanal y rachas calculadas mientras registras",
      "24 estándares de habilidad que sí puedes probar",
      "Todo tu historial a un deslizamiento de distancia",
      "El registro se mantiene honesto, incluso cuando tú no",
    ],
  },
  anywhere: {
    eyebrow: "En cualquier lugar",
    title: "Hecho para la barra, los anillos y el suelo del salón",
    description:
      "La calistenia no necesita gimnasio. Calistify puntúa cualquier superficie donde entrenes — el único equipo eres tú.",
    places: [
      {
        title: "En el parque",
        copy: "Barras, anillas y paralelas. Registra dominadas, fondos e intentos de muscle-up en cuanto te sueltes de la barra.",
      },
      {
        title: "En casa",
        copy: "Una esterilla y dos metros de suelo. Escaleras de flexiones, aguantos hollow y sentadillas pistol cuentan igual.",
      },
      {
        title: "De viaje",
        copy: "Habitación de hotel, playa, refugio de montaña — los estándares de peso corporal viajan contigo y la racha sigue contando.",
      },
    ],
  },
  faq: {
    title: "Preguntas, respondidas",
    items: [
      {
        q: "¿Necesito equipamiento?",
        a: "No. Cada ejercicio de Calistify se puntúa con peso corporal — repeticiones, tiempo de agarre o peso añadido opcional si usas chaleco o cinturón. Una barra de dominadas y un par de anillas abren todo el árbol, pero el suelo solo basta para el primer mes.",
      },
      {
        q: "¿Cómo funciona la detección automática de PR?",
        a: "Cada ejercicio tiene una métrica: repeticiones, segundos de agarre o carga añadida. Cuando guardas una sesión, Calistify toma la mejor serie de cada ejercicio, la compara con tu mejor marca almacenada y la promueve cuando la supera — conservando el valor anterior para que veas la diferencia.",
      },
      {
        q: "¿Qué cuenta como desbloquear una habilidad?",
        a: "Tú. Cada habilidad del árbol lleva un estándar concreto — un número de repeticiones, un tiempo de agarre o una prueba técnica limpia — y mueves el nodo de entrenando a dominado cuando lo cumples. Nada se otorga por ti, y esa es la idea.",
      },
      {
        q: "¿Puedo entrenar con un coach o un programa?",
        a: "Sí. Las sesiones son de forma libre: ponle nombre al día, añade los ejercicios que te dieron y registra exactamente lo que hiciste. Calistify informa del resultado sin intentar prescribir la entrada.",
      },
      {
        q: "¿Hay muro o capa social?",
        a: "Sin muro, sin seguidores, sin tabla de posiciones. Calistify es un registro — la comparación siempre es contra tu propio historial.",
      },
    ],
  },
  footer: {
    badge: "Disponible ahora",
    title: "Empieza tu primera sesión hoy",
    body: "Descárgala, monta tu registro en menos de un minuto y deja que los PR se apilen solos.",
    downloadCta: "Descargar la app",
    guideCta: "Ver la guía de usuario",
    tagline:
      "El registro de entrenamiento de calistenia que lleva la cuenta. Registra sesiones, sigue tus PR, desbloquea habilidades.",
    product: "Producto",
    resources: "Recursos",
    legal: "Legal",
    userGuide: "Guía de usuario",
    getTheApp: "Obtener la app",
    terms: "Términos del servicio",
    privacy: "Política de privacidad",
    rights: "Todos los derechos reservados.",
    copyright: (year: number) => `© ${year} Calistify.`,
  },
  seo: {
    home: {
      title: "Calistify — Registro de entrenamiento de calistenia",
      description:
        "Calistify es el registro de entrenamiento de calistenia: anota una sesión en menos de un minuto, deja que tus récords se actualicen solos y avanza por un árbol de 24 habilidades.",
    },
    guide: {
      title: "Centro de ayuda de Calistify — guía de usuario",
      description:
        "Cómo anotar sesiones, leer los récords personales automáticos, usar el árbol de habilidades y resolver los problemas habituales de Calistify.",
    },
    terms: {
      title: "Términos del servicio — Calistify",
      description:
        "Los términos que se aplican al usar Calistify: qué es la app, cuentas, salud y seguridad, uso aceptable y cambios.",
    },
    privacy: {
      title: "Política de privacidad — Calistify",
      description:
        "Qué recoge Calistify, cómo se usa tu historial de entrenamiento, quién lo procesa y cómo exportarlo o borrarlo.",
    },
  },
  help: {
    label: "Centro de ayuda",
    title: "¿En qué podemos ayudarte?",
    subtitle:
      "Respuestas breves y prácticas sobre las sesiones, los récords personales, el árbol de habilidades y tus datos.",
    search: "Buscar en la guía",
    searchEmpty: "Ningún artículo coincide con esa búsqueda.",
    topics: "Explorar por tema",
    allArticles: "Todos los artículos",
    articles: (n: number) => `${n} artículos`,
    minutes: (n: number) => `${n} min de lectura`,
    onThisPage: "En esta página",
    helpful: "¿Te ha servido esta página?",
    yes: "Sí",
    no: "No",
    thanks: "Gracias, lo tendremos en cuenta.",
    related: "Artículos relacionados",
    previous: "Anterior",
    next: "Siguiente",
    openTopics: "Explorar temas",
    menu: "Temas",
    closeTopics: "Ocultar temas",
    feedback: {
      yesTitle: "¡Genial! ¿Qué funcionó mejor para ti?",
      noTitle: "Vaya, lo sentimos. ¿Qué te ha frenado?",
      yesOptions: [
        "La guía funcionó como esperaba",
        "Fue fácil encontrar la información que necesitaba",
        "Fue fácil entender el producto y sus funciones",
        "La documentación está actualizada",
      ],
      noOptions: [
        "La respuesta no estaba aquí",
        "Costó encontrarla",
        "Los pasos no funcionaron",
        "Faltaba algo o estaba desactualizado",
      ],
      comment: "(Opcional) ¿Quieres contarnos algo más sobre tu experiencia?",
      cancel: "Cancelar",
      submit: "Enviar comentarios",
      thanksTitle: "¡Gracias por tu comentario!",
      thanksBody: "Nos ayuda a que la guía siga siendo útil.",
    },
  },
  site: {
    backToSite: "Volver al sitio",
    lastUpdated: "Última actualización",
  },
};
