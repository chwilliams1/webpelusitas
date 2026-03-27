export const siteConfig = {
  name: "Jardín Infantil Pequeños Exploradores",
  shortName: "Pequeños Exploradores",
  slogan: "Donde cada día es una aventura de aprendizaje",
  description:
    "Jardín infantil en La Serena con más de 15 años de experiencia. Sala Cuna, Nivel Medio y Transición. Reconocido por JUNJI. Metodología lúdica e integral para niños de 0 a 6 años.",
  address: "Av. Francisco de Aguirre 350, La Serena, Región de Coquimbo",
  phone: "+56 51 2XX XXXX",
  phoneDisplay: "(51) 2XX XXXX",
  whatsapp: "+56 9 XXXX XXXX",
  whatsappLink:
    "https://wa.me/569XXXXXXXX?text=Hola%2C%20me%20gustar%C3%ADa%20obtener%20informaci%C3%B3n%20sobre%20el%20jard%C3%ADn%20infantil",
  email: "contacto@pequenosexploradores.cl",
  schedule: "Lunes a Viernes, 7:30 a 18:30",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3540.!2d-71.2520!3d-29.9070!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDU0JzI1LjIiUyA3McKwMTUnMDcuMiJX!5e0!3m2!1ses!2scl!4v1",
  social: {
    facebook: "https://facebook.com/pequenosexploradores",
    instagram: "https://instagram.com/pequenosexploradores",
    youtube: "https://youtube.com/@pequenosexploradores",
  },
};

export const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Programas", href: "/programas" },
  { label: "Admisión", href: "/admision" },
  { label: "Galería", href: "/galeria" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
];

export const stats = [
  { value: 15, suffix: "+", label: "Años de experiencia" },
  { value: 200, suffix: "+", label: "Familias felices" },
  { value: 98, suffix: "%", label: "Recomendación" },
  { value: 100, suffix: "%", label: "Equipo certificado" },
];

export const programs = [
  {
    id: "sala-cuna",
    title: "Sala Cuna",
    ageRange: "3 meses a 2 años",
    description:
      "Un espacio seguro y estimulante donde los más pequeñitos dan sus primeros pasos en el aprendizaje. Con cariño y atención personalizada, fomentamos el desarrollo sensorial, motor y emocional.",
    color: "#FF6B6B",
    icon: "baby",
    ratio: "1 educadora por cada 6 bebés",
    objectives: [
      "Desarrollo sensoriomotor",
      "Estimulación temprana",
      "Vínculo afectivo seguro",
      "Primeros hábitos de alimentación",
      "Exploración sensorial",
    ],
    schedule: "7:30 a 18:30",
    activities: [
      "Estimulación musical",
      "Juego heurístico",
      "Cuentacuentos",
      "Expresión corporal",
      "Exploración al aire libre",
    ],
  },
  {
    id: "nivel-medio",
    title: "Nivel Medio",
    ageRange: "2 a 4 años",
    description:
      "La curiosidad se desborda en esta etapa. A través del juego y la exploración, los niños desarrollan su lenguaje, creatividad y habilidades sociales en un ambiente lleno de aventuras.",
    color: "#7EC8E3",
    icon: "blocks",
    ratio: "1 educadora por cada 10 niños",
    objectives: [
      "Desarrollo del lenguaje",
      "Pensamiento lógico-matemático",
      "Habilidades sociales",
      "Autonomía e independencia",
      "Creatividad y expresión artística",
    ],
    schedule: "7:30 a 18:30",
    activities: [
      "Inglés básico",
      "Taller de arte",
      "Psicomotricidad",
      "Huerto escolar",
      "Juegos cooperativos",
    ],
  },
  {
    id: "transicion",
    title: "Transición",
    ageRange: "4 a 6 años",
    description:
      "Preparamos a los niños para su gran salto al colegio. Desarrollamos habilidades de lectoescritura, pensamiento matemático y habilidades socioemocionales con metodología lúdica.",
    color: "#4ECDC4",
    icon: "backpack",
    ratio: "1 educadora por cada 12 niños",
    objectives: [
      "Pre-lectura y pre-escritura",
      "Pensamiento matemático",
      "Resolución de problemas",
      "Trabajo en equipo",
      "Preparación para la educación básica",
    ],
    schedule: "7:30 a 18:30",
    activities: [
      "Inglés intermedio",
      "Taller científico",
      "Robótica educativa",
      "Teatro y expresión",
      "Deportes y vida saludable",
    ],
  },
];

export const benefits = [
  {
    title: "Metodología Lúdica",
    description:
      "Aprendemos jugando con el enfoque HighScope, donde cada niño construye su propio conocimiento.",
    icon: "puzzle",
    color: "#FFC857",
  },
  {
    title: "Espacios Seguros",
    description:
      "Instalaciones amplias, luminosas y diseñadas especialmente para la exploración segura de los niños.",
    icon: "shield",
    color: "#7EC8E3",
  },
  {
    title: "Alimentación Saludable",
    description:
      "Menú elaborado por nutricionista con ingredientes frescos y adaptado a cada etapa de crecimiento.",
    icon: "apple",
    color: "#4ECDC4",
  },
  {
    title: "Equipo Certificado",
    description:
      "Educadoras y técnicos titulados, con formación continua y pasión por la educación infantil.",
    icon: "award",
    color: "#FF6B6B",
  },
  {
    title: "Inglés Temprano",
    description:
      "Programa de inmersión en inglés desde los 2 años con profesores especializados en primera infancia.",
    icon: "globe",
    color: "#FFC857",
  },
  {
    title: "Talleres Extra",
    description:
      "Música, arte, psicomotricidad, huerto escolar y más actividades para un desarrollo integral.",
    icon: "palette",
    color: "#7EC8E3",
  },
];

export const dailySchedule = [
  {
    time: "7:30",
    activity: "Recepción",
    description: "Bienvenida cariñosa y juego libre",
    icon: "sunrise",
    color: "#FFC857",
  },
  {
    time: "9:00",
    activity: "Circle Time",
    description: "Saludo, calendario y planificación del día",
    icon: "users",
    color: "#7EC8E3",
  },
  {
    time: "10:00",
    activity: "Actividad Dirigida",
    description: "Experiencia de aprendizaje del día",
    icon: "book",
    color: "#4ECDC4",
  },
  {
    time: "11:00",
    activity: "Juego Libre",
    description: "Exploración y juego en el patio",
    icon: "sun",
    color: "#FF6B6B",
  },
  {
    time: "12:00",
    activity: "Almuerzo",
    description: "Comida saludable y nutritiva",
    icon: "utensils",
    color: "#FFC857",
  },
  {
    time: "13:00",
    activity: "Siesta",
    description: "Descanso reparador",
    icon: "moon",
    color: "#7EC8E3",
  },
  {
    time: "15:00",
    activity: "Taller",
    description: "Inglés, arte, música o ciencias",
    icon: "palette",
    color: "#4ECDC4",
  },
  {
    time: "16:30",
    activity: "Merienda",
    description: "Snack saludable de la tarde",
    icon: "cookie",
    color: "#FF6B6B",
  },
  {
    time: "18:00",
    activity: "Despedida",
    description: "Recuento del día y entrega feliz",
    icon: "heart",
    color: "#FFC857",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Carolina Muñoz",
    role: "Mamá de Sofía (Nivel Medio)",
    quote:
      "Desde que Sofía entró a Pequeños Exploradores, su desarrollo ha sido increíble. Llega a casa cantando en inglés y contándonos todo lo que aprendió. Las educadoras son maravillosas y se nota el cariño que le tienen a cada niño.",
    rating: 5,
  },
  {
    id: 2,
    name: "Rodrigo Tapia",
    role: "Papá de Matías (Transición)",
    quote:
      "Lo mejor que pudimos hacer fue elegir este jardín. Matías está súper preparado para el colegio y lo más importante: es feliz. El equipo es muy profesional y siempre están comunicándose con nosotros.",
    rating: 5,
  },
  {
    id: 3,
    name: "Francisca Rojas",
    role: "Mamá de Emilia (Sala Cuna)",
    quote:
      "Me costó mucho dejar a mi guagua tan chiquitita, pero desde el primer día me sentí tranquila. Las tías son muy cariñosas y la Emilia se adaptó rapidísimo. Las fotos que nos mandan durante el día son lo mejor.",
    rating: 5,
  },
  {
    id: 4,
    name: "Alejandro Cortés",
    role: "Papá de Tomás y Amanda",
    quote:
      "Tenemos a nuestros dos hijos acá y no los cambiaríamos por nada. El jardín tiene una calidez especial que no encontramos en ningún otro lugar. Los talleres de huerto y ciencias son espectaculares.",
    rating: 5,
  },
  {
    id: 5,
    name: "Valentina Pizarro",
    role: "Mamá de Benjamín (Nivel Medio)",
    quote:
      "El Benja ha florecido en Pequeños Exploradores. Su confianza, sus habilidades sociales, todo ha mejorado enormemente. Además, la alimentación es excelente, come cosas que en la casa ni probaría.",
    rating: 5,
  },
];

export const teamMembers = [
  {
    id: 1,
    name: "María Paz González",
    role: "Directora",
    title: "Educadora de Párvulos, Mg. en Gestión Educacional",
    experience: "18 años",
    phrase: "Cada niño tiene un mundo interior esperando ser descubierto.",
    category: "direccion",
  },
  {
    id: 2,
    name: "Camila Fernández",
    role: "Coordinadora Pedagógica",
    title: "Educadora de Párvulos, Esp. en Currículum",
    experience: "12 años",
    phrase:
      "La mejor inversión que hacemos como sociedad es en la primera infancia.",
    category: "direccion",
  },
  {
    id: 3,
    name: "Andrea Molina",
    role: "Educadora Sala Cuna",
    title: "Educadora de Párvulos",
    experience: "8 años",
    phrase:
      "Los primeros años son mágicos y yo tengo el privilegio de ser parte de ellos.",
    category: "educadoras",
  },
  {
    id: 4,
    name: "Javiera Soto",
    role: "Educadora Nivel Medio",
    title: "Educadora de Párvulos, Mención Inglés",
    experience: "10 años",
    phrase: "Aprender jugando es la forma más natural de crecer.",
    category: "educadoras",
  },
  {
    id: 5,
    name: "Constanza Herrera",
    role: "Educadora Transición",
    title: "Educadora de Párvulos, Esp. en Necesidades Educativas",
    experience: "9 años",
    phrase:
      "Preparar a los niños para el mundo es prepararlos para ser felices.",
    category: "educadoras",
  },
  {
    id: 6,
    name: "Paula Araya",
    role: "Técnico en Párvulos",
    title: "Técnico en Educación Parvularia",
    experience: "6 años",
    phrase: "Cada sonrisa de un niño es la mejor recompensa.",
    category: "tecnicos",
  },
  {
    id: 7,
    name: "Daniela Vergara",
    role: "Técnico en Párvulos",
    title: "Técnico en Educación Parvularia",
    experience: "5 años",
    phrase: "Acompañar el crecimiento de los niños llena mi corazón.",
    category: "tecnicos",
  },
  {
    id: 8,
    name: "Lorena Castillo",
    role: "Técnico en Párvulos",
    title: "Técnico en Educación Parvularia",
    experience: "7 años",
    phrase: "En la paciencia y el amor están las claves de la educación.",
    category: "tecnicos",
  },
  {
    id: 9,
    name: "Catalina Muñoz",
    role: "Profesora de Inglés",
    title: "Pedagogía en Inglés, Cert. TEFL Kids",
    experience: "6 años",
    phrase: "Los niños aprenden un nuevo idioma cuando se divierten.",
    category: "especialistas",
  },
  {
    id: 10,
    name: "Sebastián Reyes",
    role: "Nutricionista",
    title: "Nutricionista, Esp. en Alimentación Infantil",
    experience: "8 años",
    phrase:
      "Una buena alimentación en la infancia construye la salud de toda la vida.",
    category: "especialistas",
  },
  {
    id: 11,
    name: "Francisca López",
    role: "Psicóloga Infantil",
    title: "Psicóloga, Mg. en Psicología Infantil",
    experience: "7 años",
    phrase:
      "Cuidar la salud emocional de los niños es cuidar el futuro de todos.",
    category: "especialistas",
  },
  {
    id: 12,
    name: "Roberto Díaz",
    role: "Profesor de Música",
    title: "Licenciado en Música, Esp. en Educación Musical Infantil",
    experience: "10 años",
    phrase: "La música despierta emociones que las palabras no pueden expresar.",
    category: "especialistas",
  },
];

export const blogPosts = [
  {
    slug: "como-preparar-hijo-para-el-jardin",
    title: "Cómo preparar a tu hijo para su primer día en el jardín",
    excerpt:
      "El primer día de jardín es un momento importante tanto para los niños como para los padres. Te compartimos consejos prácticos para que esta transición sea lo más suave posible.",
    category: "Consejos",
    date: "2025-03-15",
    readTime: "5 min",
    content: `
      <h2>Una nueva etapa llena de aventuras</h2>
      <p>El ingreso al jardín infantil es uno de los hitos más importantes en la vida de un niño. Es natural sentir nervios, tanto los pequeños como los papás. Pero con la preparación adecuada, este momento puede convertirse en una experiencia positiva y emocionante.</p>

      <h3>1. Habla con tu hijo sobre el jardín</h3>
      <p>Unas semanas antes, comienza a conversar sobre lo que pasará. Cuéntale sobre los juegos, los amigos nuevos y las actividades divertidas. Usa un tono positivo y entusiasta. Los cuentos sobre ir al jardín también son una excelente herramienta.</p>

      <h3>2. Practica la rutina</h3>
      <p>Comienza a ajustar los horarios de sueño y comida al horario del jardín. Si tu hijo se acuesta tarde, ve adelantando la hora de dormir gradualmente. Una rutina predecible le dará seguridad.</p>

      <h3>3. Fomenta la autonomía</h3>
      <p>Practica habilidades simples como guardar juguetes, lavarse las manos, comer solo con cuchara y ponerse los zapatos. No tiene que ser perfecto, lo importante es que empiece a intentarlo.</p>

      <h3>4. Visita el jardín antes</h3>
      <p>Si es posible, agenda una visita previa para que tu hijo conozca el espacio, las educadoras y algunos compañeros. La familiaridad reduce la ansiedad del primer día.</p>

      <h3>5. Despedida breve y cariñosa</h3>
      <p>El día del ingreso, despídete con cariño pero sin alargarlo. Una despedida rápida y segura le transmite confianza. Dile que volverás y cumple tu palabra llegando puntual.</p>

      <h3>6. Confía en el equipo</h3>
      <p>Las educadoras están capacitadas para manejar el período de adaptación. Confía en su experiencia y mantén una comunicación abierta con ellas.</p>

      <p>Recuerda: cada niño tiene su propio ritmo de adaptación. Algunos se adaptan en un día, otros necesitan semanas. Lo importante es acompañarlos con paciencia y amor.</p>
    `,
  },
  {
    slug: "alimentacion-saludable-en-la-infancia",
    title: "Alimentación saludable en la primera infancia",
    excerpt:
      "Una buena nutrición en los primeros años de vida es fundamental para el desarrollo físico y cognitivo. Descubre qué alimentos no pueden faltar en la dieta de tu hijo.",
    category: "Nutrición",
    date: "2025-03-01",
    readTime: "7 min",
    content: `
      <h2>Los cimientos de una vida saludable</h2>
      <p>La alimentación durante los primeros 6 años de vida tiene un impacto directo en el crecimiento, el desarrollo cerebral y la formación de hábitos que acompañarán a tu hijo durante toda su vida.</p>

      <h3>Grupos de alimentos esenciales</h3>
      <p>Una dieta equilibrada para niños pequeños debe incluir todos los grupos alimenticios: proteínas (carnes, legumbres, huevos), carbohidratos complejos (cereales integrales, pan), frutas y verduras variadas, lácteos y grasas saludables.</p>

      <h3>Consejos prácticos</h3>
      <p>Ofrece variedad de colores en el plato, involucra a los niños en la preparación, evita usar la comida como premio o castigo, y respeta las señales de hambre y saciedad de tu hijo.</p>

      <h3>En nuestro jardín</h3>
      <p>Contamos con un nutricionista que diseña menús semanales equilibrados, adaptados a cada grupo etario y considerando las necesidades individuales de cada niño.</p>
    `,
  },
  {
    slug: "importancia-del-juego-en-el-aprendizaje",
    title: "La importancia del juego en el aprendizaje infantil",
    excerpt:
      "El juego no es solo diversión: es la principal herramienta de aprendizaje en la primera infancia. Conoce cómo potenciamos el desarrollo a través del juego.",
    category: "Educación",
    date: "2025-02-15",
    readTime: "6 min",
    content: `
      <h2>Jugar es aprender</h2>
      <p>La neurociencia ha confirmado lo que los educadores intuían: el juego es el mecanismo natural de aprendizaje del cerebro infantil. Cuando un niño juega, está desarrollando habilidades cognitivas, sociales, emocionales y físicas simultáneamente.</p>

      <h3>Tipos de juego y sus beneficios</h3>
      <p>El juego simbólico desarrolla la creatividad e imaginación, el juego de construcción fortalece el pensamiento lógico-espacial, el juego cooperativo enseña habilidades sociales, y el juego al aire libre promueve la salud física.</p>

      <h3>Nuestra metodología</h3>
      <p>En Pequeños Exploradores utilizamos el enfoque HighScope, donde los niños planifican, realizan y revisan sus actividades de juego, desarrollando la autonomía y el pensamiento crítico desde temprana edad.</p>
    `,
  },
  {
    slug: "desarrollo-socioemocional-primera-infancia",
    title: "Desarrollo socioemocional en la primera infancia",
    excerpt:
      "Las habilidades socioemocionales son tan importantes como las cognitivas. Aprende cómo acompañar el desarrollo emocional de tu hijo.",
    category: "Desarrollo",
    date: "2025-02-01",
    readTime: "6 min",
    content: `
      <h2>Emociones que construyen el futuro</h2>
      <p>El desarrollo socioemocional en la primera infancia sienta las bases para las relaciones interpersonales, la autoestima y la capacidad de regulación emocional durante toda la vida.</p>

      <h3>Hitos del desarrollo emocional</h3>
      <p>Desde el apego seguro en los primeros meses hasta la empatía y la cooperación en la edad preescolar, cada etapa trae consigo desafíos y logros emocionales únicos.</p>

      <h3>Cómo apoyar desde casa</h3>
      <p>Nombra las emociones, valida sus sentimientos, establece límites con cariño y modela las habilidades sociales que quieres ver en tu hijo. La consistencia y la paciencia son tus mejores aliados.</p>
    `,
  },
];

export const faqs = [
  {
    question: "¿Cuál es el proceso de admisión?",
    answer:
      "El proceso es sencillo: agenda una visita para conocer nuestras instalaciones, completa el formulario de postulación, entrega la documentación requerida y listo. Te contactaremos para confirmar la disponibilidad de cupo.",
  },
  {
    question: "¿Cuáles son los horarios de atención?",
    answer:
      "Atendemos de lunes a viernes de 7:30 a 18:30 horas. Ofrecemos flexibilidad para padres que necesiten dejar o retirar a sus hijos en horarios específicos dentro de este rango.",
  },
  {
    question: "¿Qué incluye la mensualidad?",
    answer:
      "La mensualidad incluye educación, materiales pedagógicos, alimentación completa (desayuno, almuerzo y merienda), y acceso a todos los talleres regulares. Los talleres extraprogramáticos especiales tienen un costo adicional.",
  },
  {
    question: "¿Tienen convenio con alguna empresa o isapre?",
    answer:
      "Sí, mantenemos convenios con diversas empresas de La Serena y la Región de Coquimbo. Consulta directamente con nosotros para verificar si tu empresa tiene convenio vigente.",
  },
  {
    question: "¿Cómo manejan el período de adaptación?",
    answer:
      "Tenemos un protocolo de adaptación progresiva que dura entre 1 y 2 semanas. Los primeros días el niño asiste por períodos cortos que se van extendiendo gradualmente. Los padres pueden quedarse los primeros días si lo necesitan.",
  },
  {
    question: "¿Qué pasa si mi hijo tiene alergias alimentarias?",
    answer:
      "Nuestro nutricionista prepara menús alternativos para niños con alergias o intolerancias alimentarias. Solo necesitamos el certificado médico correspondiente al momento de la matrícula.",
  },
  {
    question: "¿Cuentan con seguro escolar?",
    answer:
      "Sí, todos nuestros alumnos cuentan con seguro escolar obligatorio según la normativa chilena, que cubre accidentes dentro del jardín y en el trayecto desde y hacia el hogar.",
  },
  {
    question: "¿Cómo se comunican con los padres?",
    answer:
      "Utilizamos una agenda digital donde enviamos fotos, actividades realizadas y observaciones diarias. Además, realizamos reuniones de apoderados trimestrales y entrevistas individuales cuando se requiere.",
  },
  {
    question: "¿Tienen cámaras de seguridad?",
    answer:
      "Sí, contamos con un sistema de cámaras de seguridad en todas las áreas comunes y salas. Las grabaciones se mantienen según la normativa vigente de protección de datos.",
  },
  {
    question: "¿Qué documentos necesito para la matrícula?",
    answer:
      "Necesitas: certificado de nacimiento del niño, cédula de identidad de ambos padres, certificado de vacunas al día, informe médico reciente y, si aplica, certificado de alergias o condiciones especiales.",
  },
];

export const galleryCategories = [
  "Todas",
  "Sala Cuna",
  "Nivel Medio",
  "Transición",
  "Eventos",
  "Instalaciones",
];

export const galleryItems = [
  {
    id: 1,
    category: "Sala Cuna",
    title: "Estimulación temprana",
    color: "#FF6B6B",
  },
  {
    id: 2,
    category: "Sala Cuna",
    title: "Juego sensorial",
    color: "#FFC857",
  },
  {
    id: 3,
    category: "Nivel Medio",
    title: "Taller de arte",
    color: "#7EC8E3",
  },
  {
    id: 4,
    category: "Nivel Medio",
    title: "Clase de inglés",
    color: "#4ECDC4",
  },
  {
    id: 5,
    category: "Transición",
    title: "Experimentos científicos",
    color: "#FF6B6B",
  },
  {
    id: 6,
    category: "Transición",
    title: "Pre-lectura",
    color: "#FFC857",
  },
  {
    id: 7,
    category: "Eventos",
    title: "Día de la familia",
    color: "#7EC8E3",
  },
  {
    id: 8,
    category: "Eventos",
    title: "Fiestas patrias",
    color: "#4ECDC4",
  },
  {
    id: 9,
    category: "Instalaciones",
    title: "Patio de juegos",
    color: "#FF6B6B",
  },
  {
    id: 10,
    category: "Instalaciones",
    title: "Sala de psicomotricidad",
    color: "#FFC857",
  },
  {
    id: 11,
    category: "Eventos",
    title: "Navidad en el jardín",
    color: "#7EC8E3",
  },
  {
    id: 12,
    category: "Instalaciones",
    title: "Comedor",
    color: "#4ECDC4",
  },
];

export const pricingPlans = [
  {
    name: "Media Jornada",
    schedule: "7:30 a 13:00",
    price: "$180.000",
    features: [
      "Programa educativo completo",
      "Desayuno y almuerzo",
      "Materiales pedagógicos",
      "Talleres regulares",
      "Agenda digital",
      "Seguro escolar",
    ],
    highlighted: false,
  },
  {
    name: "Jornada Completa",
    schedule: "7:30 a 18:30",
    price: "$280.000",
    features: [
      "Programa educativo completo",
      "Desayuno, almuerzo y merienda",
      "Materiales pedagógicos",
      "Todos los talleres incluidos",
      "Agenda digital",
      "Seguro escolar",
      "Talleres extraprogramáticos",
      "Apoyo psicopedagógico",
    ],
    highlighted: true,
  },
  {
    name: "Jornada Extendida",
    schedule: "7:00 a 19:00",
    price: "$320.000",
    features: [
      "Todo lo de Jornada Completa",
      "Horario extendido flexible",
      "Snack adicional",
      "Actividades recreativas extra",
      "Prioridad en talleres especiales",
      "Agenda digital premium",
    ],
    highlighted: false,
  },
];

export const admissionSteps = [
  {
    step: 1,
    title: "Agenda una Visita",
    description:
      "Contáctanos para coordinar una visita guiada por nuestras instalaciones. Conocerás al equipo y podrás resolver todas tus dudas.",
  },
  {
    step: 2,
    title: "Formulario de Postulación",
    description:
      "Completa nuestro formulario de postulación con los datos del niño y la familia. Es rápido y sencillo.",
  },
  {
    step: 3,
    title: "Entrevista Familiar",
    description:
      "Agendamos una entrevista con la directora para conocer mejor a tu familia y las necesidades de tu hijo.",
  },
  {
    step: 4,
    title: "Documentación",
    description:
      "Entrega la documentación requerida: certificado de nacimiento, carnet de vacunas, informe médico y cédulas de identidad.",
  },
  {
    step: 5,
    title: "Matrícula",
    description:
      "¡Bienvenidos a la familia! Firma el contrato, realiza el pago de matrícula y tu hijo ya es parte de Pequeños Exploradores.",
  },
];
