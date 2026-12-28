export type BlogSource = { label: string; url: string };

export type BlogPost = {
  id: string;
  title: string;
  date: string;
  author: string;
  categories: string[];
  sector: string;
  service: string;
  metaDescription: string;
  keywords: string[];
  image: string;
  imageAlt: string;
  excerpt: string;
  body: { heading: string; paragraphs: string[] }[];
  sources: BlogSource[];
};

export const blogPosts: BlogPost[] = [
  {
    id: "tratamiento-especializado-pisos",
    title: "Tratamiento especializado de pisos: guía práctica según el tipo de superficie",
    date: "2027-01-11",
    author: "Equipo EMINSER",
    categories: ["Cuidado de espacios", "Tratamiento de pisos", "Facility management"],
    sector: "Corporativo, residencial y entidades públicas",
    service: "Aseo integral",
    metaDescription: "Conozca cómo tratar mármol, porcelanato, vinilo, madera y concreto. Guía de EMINSER sobre tratamiento especializado de pisos en el servicio de aseo integral.",
    keywords: ["tratamiento de pisos", "cristalizado de mármol", "encerado de pisos", "aseo integral", "facility management", "empresa de aseo en Colombia"],
    image: "/images/services/building.jpg",
    imageAlt: "Operario uniformado puliendo un piso de mármol brillante",
    excerpt: "Los pisos reciben el mayor desgaste y son una de las primeras superficies que perciben los visitantes. Un tratamiento adecuado mejora la imagen, prolonga la vida útil del material y reduce los costos de reposición.",
    body: [
      { heading: "Cada superficie necesita un tratamiento distinto", paragraphs: ["No existe un tratamiento único para todos los pisos. El mármol, el granito y el terrazo responden bien al pulido con diamante, el cristalizado y el sellado. El vinilo y los laminados requieren decapado, encerado y brillado periódico. La cerámica y el porcelanato se benefician del lavado profundo y el sellado de juntas, mientras que el concreto puede pulirse, endurecerse o protegerse con recubrimientos epóxicos. Usar productos o técnicas incorrectas puede manchar, opacar o dañar el material de forma permanente."] },
      { heading: "Tips para un tratamiento exitoso", paragraphs: ["Identifique el tipo de piso y su estado antes de intervenir. Haga una prueba en un área pequeña y poco visible, use productos con el pH adecuado y retire por completo los residuos de tratamientos anteriores. Programe las intervenciones en horarios de baja circulación, señalice las zonas húmedas y respete los tiempos de secado. Defina una frecuencia de mantenimiento para evitar que el piso llegue a necesitar una recuperación profunda."] },
      { heading: "El tratamiento de pisos dentro del facility management", paragraphs: ["En el facility management, el cuidado de los pisos se planea y mide con anticipación. EMINSER define para cada sede un cronograma según el tráfico, el tipo de superficie y el presupuesto del cliente, y realiza seguimiento mediante acuerdos de nivel de servicio (ANS)."] },
      { heading: "¿Sus pisos necesitan recuperación?", paragraphs: ["Solicite una visita técnica y una cotización con el equipo de EMINSER."] },
    ],
    sources: [
      { label: "HG – Mantenimiento de suelos de piedra natural o mármol", url: "https://hg.eu/es/consejos/mantenimiento-de-suelos-de-piedra-natural" },
      { label: "HG – Cómo limpiar mármol y piedra natural sin dañarlos", url: "https://hg.eu/es/consejos/limpiar-piedra-natural" },
    ],
  },
  {
    id: "maquinaria-aseo-industrial",
    title: "Maquinaria de aseo industrial: cómo usarla de forma segura y eficiente",
    date: "2027-01-25",
    author: "Equipo EMINSER",
    categories: ["Maquinaria", "Seguridad", "Eficiencia operativa"],
    sector: "Corporativo, bodegas, zonas francas y entidades públicas",
    service: "Aseo integral y suministro de maquinaria",
    metaDescription: "Tips para usar fregadoras, aspiradoras industriales, hidrolavadoras y brilladoras de forma segura y eficiente. Buenas prácticas de EMINSER en aseo integral.",
    keywords: ["maquinaria de aseo industrial", "fregadora de pisos", "hidrolavadora", "aspiradora industrial", "aseo integral", "facility management"],
    image: "/images/services/supplies.jpg",
    imageAlt: "Operaria utilizando maquinaria de aseo industrial",
    excerpt: "La maquinaria de aseo industrial multiplica la productividad y mejora los resultados en áreas grandes. Una máquina mal usada puede dañar superficies, desperdiciar insumos o causar accidentes.",
    body: [
      { heading: "Elegir la máquina correcta para cada espacio", paragraphs: ["Las fregadoras automáticas son ideales para áreas extensas de piso duro, las aspiradoras industriales sirven para polvo y residuos sólidos o líquidos según el modelo, las hidrolavadoras se usan en exteriores y parqueaderos, y las brilladoras mantienen el brillo de pisos encerados o sellados."] },
      { heading: "Tips de uso seguro", paragraphs: ["Solo personal capacitado debe operar la maquinaria. Antes de cada uso revise cables, enchufes, mangueras y cepillos, y verifique el nivel de batería o combustible. Use los elementos de protección indicados, señalice el área y nunca deje el equipo encendido sin supervisión. Al terminar, limpie tanques, filtros y cepillos."] },
      { heading: "Mantenimiento preventivo", paragraphs: ["Lleve una hoja de vida de cada equipo con mantenimientos, repuestos y horas de uso. EMINSER asigna la maquinaria adecuada a cada sede y programa su mantenimiento para evitar interrupciones."] },
      { heading: "Máquinas y personal capacitado", paragraphs: ["¿Necesita maquinaria especializada o personal capacitado para operarla? Conozca nuestro catálogo de más de 400 productos y solicite una cotización."] },
    ],
    sources: [
      { label: "Kärcher – Manual de fregadora: capacitación y calificación del operador", url: "https://s1.kaercher-media.com/documents/manuals/raw/000/BTA-5520267-000-01.pdf" },
      { label: "Kärcher – Instrucciones de seguridad para fregadoras", url: "https://www.kaercher.com/documents/manuals/html/BTA-5765072-000-12/EN.html" },
    ],
  },
  {
    id: "lavado-fachadas-altura",
    title: "Lavado de fachadas en altura: cómo se hace de forma segura y profesional",
    date: "2027-02-08",
    author: "Equipo EMINSER",
    categories: ["Trabajo en alturas", "Lavado de fachadas", "Seguridad"],
    sector: "Edificios empresariales, residenciales y entidades públicas",
    service: "Lavado de fachadas",
    metaDescription: "Así se realiza el lavado de fachadas en altura con personal certificado y medidas de seguridad. Conozca el proceso de EMINSER y qué exigir a su proveedor.",
    keywords: ["lavado de fachadas", "trabajo en alturas", "limpieza de vidrios en altura", "mantenimiento de edificios", "facility management", "Bogotá"],
    image: "/images/services/building.jpg",
    imageAlt: "Técnico trabajando de forma segura en la fachada de un edificio",
    excerpt: "La fachada es la carta de presentación de un edificio. Su limpieza exige trabajo en alturas y debe realizarse con personal certificado y un sistema de seguridad riguroso.",
    body: [
      { heading: "Planeación: la seguridad empieza antes de subir", paragraphs: ["Todo lavado inicia con una inspección del tipo de material, los puntos de anclaje, los obstáculos y los accesos. Se define el método de acceso apropiado, como silletas, andamios colgantes o plataformas elevadoras, y se prepara el permiso de trabajo en alturas y el aislamiento de la zona inferior."] },
      { heading: "Lo que debe exigir a su proveedor", paragraphs: ["Verifique la certificación vigente del personal conforme a la normatividad colombiana, la existencia de un coordinador de trabajo en alturas y el estado certificado de arneses, líneas de vida, conectores y anclajes. Exija un plan de rescate, la suspensión de la actividad ante lluvia o viento fuerte y las pólizas de responsabilidad civil."] },
      { heading: "Productos y técnicas que cuidan su fachada", paragraphs: ["El vidrio se limpia con productos que no dejan residuos. La piedra y el ladrillo pueden requerir hidrolavado a presión controlada para no erosionar la superficie. EMINSER adapta el tratamiento a cada material y dispone de personal capacitado."] },
    ],
    sources: [
      { label: "Ministerio del Trabajo – Resolución 4272 de 2021", url: "https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_mtra_4272_2021.htm" },
      { label: "Colmena Seguros – ABECÉ de la Resolución 4272 de 2021", url: "https://colmenaseguros.com/documents/d/guest/abece-resolucion-4272-de-2021" },
    ],
  },
  {
    id: "robotica-aseo",
    title: "Robótica en el aseo: así están cambiando los robots la limpieza de espacios",
    date: "2027-02-22",
    author: "Equipo EMINSER",
    categories: ["Tendencias", "Robótica", "Innovación"],
    sector: "Corporativo, centros comerciales, aeropuertos y zonas francas",
    service: "Aseo integral y facility management",
    metaDescription: "Robots fregadores, aspiradoras autónomas y desinfección con tecnología: tendencias en robótica para el aseo y cómo se integran al facility management.",
    keywords: ["robótica en el aseo", "robot fregador", "limpieza autónoma", "innovación en aseo", "facility management", "tendencias en limpieza"],
    image: "/images/services/planning.jpg",
    imageAlt: "Tecnología robótica aplicada al aseo de instalaciones",
    excerpt: "Fregadoras autónomas y equipos de desinfección inteligente hacen parte de una operación moderna. El futuro del aseo profesional combina tecnología y talento humano.",
    body: [
      { heading: "Qué hacen los robots de limpieza", paragraphs: ["Los robots recorren áreas siguiendo rutas programadas, evitan obstáculos y registran dónde y cuánto limpiaron. Son útiles en pasillos, lobbies, bodegas y otras superficies amplias en horarios nocturnos."] },
      { heading: "Beneficios para la operación", paragraphs: ["La robótica libera al personal de tareas repetitivas para que se concentre en baños, áreas críticas, atención de novedades y detalle de pisos. Además, genera datos que permiten medir rutas, tiempos y cumplimiento de ANS."] },
      { heading: "Cómo evaluar si su instalación está lista", paragraphs: ["Los robots funcionan mejor en espacios amplios con pisos duros y uniformes. Antes de invertir conviene analizar el área, el tipo de suciedad y el retorno esperado. EMINSER identifica dónde la innovación genera valor real."] },
    ],
    sources: [
      { label: "Counterpoint Research – Commercial Cleaning Robot Market", url: "https://counterpointresearch.com/en/insights/commercial-cleaning-robot-market-poised-for-rapid-growth" },
      { label: "Mordor Intelligence – Cleaning Robot Market", url: "https://www.mordorintelligence.com/industry-reports/cleaning-robot-market" },
    ],
  },
  {
    id: "iot-analitica-facility",
    title: "IoT y analítica de datos: el nuevo facility management basado en información",
    date: "2027-03-08",
    author: "Equipo EMINSER",
    categories: ["Tendencias", "Tecnología", "Facility management"],
    sector: "Corporativo, residencial y entidades públicas",
    service: "Facility management",
    metaDescription: "Sensores IoT y analítica de datos permiten operar edificios con información en tiempo real. Conozca cómo la tecnología transforma el facility management.",
    keywords: ["facility management", "IoT", "analítica de datos", "edificios inteligentes", "indicadores de servicio", "ANS", "gestión de instalaciones"],
    image: "/images/services/planning.jpg",
    imageAlt: "Tablero digital de indicadores de una instalación",
    excerpt: "Gracias al IoT y la analítica de datos es posible decidir con información real sobre ocupación, consumos, uso de áreas y desempeño de los servicios.",
    body: [
      { heading: "Qué es el IoT aplicado a las instalaciones", paragraphs: ["El IoT conecta sensores que miden ocupación, flujo de personas, niveles de insumos, temperatura, humedad y consumo de agua o energía. Esa información se consulta en tiempo real y puede generar alertas automáticas."] },
      { heading: "Del aseo por rutina al aseo por demanda", paragraphs: ["Con datos de uso, el servicio se ajusta a la demanda: se refuerza el aseo en áreas más utilizadas, se reponen insumos a tiempo y se detectan fallas antes de que se conviertan en daños mayores."] },
      { heading: "Indicadores que el cliente puede ver", paragraphs: ["Los tableros permiten consultar el cumplimiento de los ANS, las novedades atendidas y los tiempos de respuesta. EMINSER desarrolla junto con sus clientes modelos basados en IoT y analítica para tomar mejores decisiones."] },
    ],
    sources: [
      { label: "Telekom IoT – Smart cleaning", url: "https://iot.telekom.com/en/blog/smart-cleaning-cleans-buildings-efficiently-and-sustainably" },
      { label: "Schneider Electric – 5 ways IoT sensing creates responsive workspaces", url: "https://blog.se.com/buildings/2025/01/07/5-ways-iot-sensing-creates-responsive-workspaces/" },
    ],
  },
  {
    id: "que-es-facility-management",
    title: "¿Qué es el facility management y por qué tercerizar los servicios de su edificio?",
    date: "2027-03-22",
    author: "Equipo EMINSER",
    categories: ["Facility management", "Tercerización", "Eficiencia"],
    sector: "Corporativo, propiedad horizontal y entidades públicas",
    service: "Facility management",
    metaDescription: "Qué es el facility management, qué servicios incluye y qué beneficios trae tercerizar aseo, cafetería, mantenimiento, jardinería y fumigación con un solo proveedor.",
    keywords: ["qué es facility management", "tercerización de servicios", "aseo y cafetería", "mantenimiento locativo", "outsourcing de aseo", "empresa de facility management Colombia"],
    image: "/images/services/planning.jpg",
    imageAlt: "Equipo de servicios generales reunido en un edificio empresarial",
    excerpt: "Facility management es la gestión integral de servicios que permiten que un edificio funcione: aseo, cafetería, mantenimiento, jardinería, control de plagas y suministro de insumos.",
    body: [
      { heading: "Qué servicios incluye", paragraphs: ["Incluye servicios blandos como aseo, cafetería y jardinería, y servicios técnicos como mantenimiento de infraestructura, redes eléctricas e hidrosanitarias y obra civil menor. El objetivo es coordinarlos bajo una sola planeación con indicadores y un punto de contacto."] },
      { heading: "Beneficios de tercerizar con un solo proveedor", paragraphs: ["Reduce la carga administrativa gracias a un solo contrato, una sola factura y un responsable. También aporta personal seleccionado y capacitado, maquinaria especializada, compras a escala y procesos estandarizados."] },
      { heading: "Cómo elegir a su aliado", paragraphs: ["Busque trayectoria comprobable, sistemas de gestión certificados, ANS medibles y capacidad de adaptación. EMINSER cuenta con 27 años de experiencia en aseo, cafetería y mantenimiento en Colombia."] },
      { heading: "Una propuesta a la medida", paragraphs: ["Contrate solo los servicios que sus instalaciones necesitan y solicite una propuesta de facility management a EMINSER."] },
    ],
    sources: [
      { label: "ISO – ISO 41001:2018 Facility management", url: "https://www.iso.org/standard/68021.html" },
      { label: "ISO – ISO 41011:2024 Facility management", url: "https://www.iso.org/standard/82405.html" },
    ],
  },
  {
    id: "plan-aseo-copropriedad",
    title: "Plan de aseo preventivo y correctivo: la clave para una copropiedad impecable",
    date: "2027-04-05",
    author: "Equipo EMINSER",
    categories: ["Propiedad horizontal", "Aseo", "Planeación"],
    sector: "Residencial y propiedad horizontal",
    service: "Aseo integral",
    metaDescription: "Cómo diseñar un plan de aseo preventivo y correctivo para conjuntos y edificios residenciales. Guía para administradores de propiedad horizontal.",
    keywords: ["plan de aseo", "aseo para conjuntos residenciales", "propiedad horizontal", "empresa de aseo", "aseo preventivo", "facility management"],
    image: "/images/services/interior.jpg",
    imageAlt: "Operaria realizando el aseo de las zonas comunes de un edificio residencial",
    excerpt: "La diferencia entre una copropiedad impecable y una con problemas constantes suele estar en la planeación preventiva y correctiva.",
    body: [
      { heading: "Aseo preventivo: anticiparse a la suciedad", paragraphs: ["Organice actividades diarias, semanales y periódicas. Halls, ascensores y shut de basuras requieren frecuencias distintas a las escaleras, parqueaderos, vidrios o tratamientos de pisos. Un cronograma claro evita deterioros y distribuye mejor el tiempo del personal."] },
      { heading: "Aseo correctivo: responder rápido a las novedades", paragraphs: ["Defina cómo se reportan derrames, fugas, eventos o afectaciones por lluvias, quién las atiende y en cuánto tiempo. Las brigadas permiten reforzar la operación sin aumentar el personal fijo."] },
      { heading: "Tips para administradores", paragraphs: ["Defina áreas y frecuencias por escrito, establezca indicadores de cumplimiento y tiempos de respuesta, y revise los resultados mensualmente. EMINSER diseña el plan junto con el administrador y adapta la operación al presupuesto de la copropiedad."] },
    ],
    sources: [
      { label: "Ley 675 de 2001 – Régimen de propiedad horizontal", url: "https://www.minambiente.gov.co/wp-content/uploads/2021/06/ley-675-2001.pdf" },
      { label: "Ministerio de Vivienda – Cartilla de propiedad horizontal", url: "https://minvivienda.gov.co/sites/default/files/2020-07/cartilla-propiedad-horizontal-web.pdf" },
    ],
  },
  {
    id: "manejo-integrado-plagas",
    title: "Manejo integrado de plagas: cómo proteger oficinas, comedores y bodegas",
    date: "2027-04-19",
    author: "Equipo EMINSER",
    categories: ["Fumigación", "Control de plagas", "Salud"],
    sector: "Corporativo, comedores, bodegas y entidades públicas en Bogotá",
    service: "Fumigación y control de plagas",
    metaDescription: "Prevención y control de roedores e insectos en oficinas, comedores y bodegas. Manejo integrado de plagas en Bogotá con concepto sanitario favorable.",
    keywords: ["fumigación en Bogotá", "control de plagas", "control de roedores", "manejo integrado de plagas", "desinfección ambiental", "empresa de fumigación"],
    image: "/images/services/building.jpg",
    imageAlt: "Técnico realizando control profesional de plagas",
    excerpt: "Las plagas afectan la salud, contaminan alimentos y pueden dañar instalaciones e inventarios. El manejo integrado combina prevención, monitoreo y control permanente.",
    body: [
      { heading: "Prevenir es más efectivo que fumigar", paragraphs: ["Selle grietas y orificios, conserve los alimentos cerrados, retire residuos a diario, evite acumulación de materiales en desuso y controle la humedad. Un diagnóstico inicial identifica los puntos críticos de cada sede."] },
      { heading: "Técnicas de control según el caso", paragraphs: ["Para insectos se utilizan aspersión, micronebulización o termonebulización. Para roedores se usan cebos y trampas estratégicamente ubicadas. En comedores se aplican protocolos especiales y tiempos de reingreso."] },
      { heading: "Qué exigir a su proveedor", paragraphs: ["Exija concepto sanitario favorable, personal capacitado, productos registrados, fichas de seguridad e informes técnicos. EMINSER presta el servicio en Bogotá como parte de su solución de facility management."] },
    ],
    sources: [
      { label: "Resolución 2674 de 2013 – Saneamiento básico", url: "https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=54030" },
      { label: "Secretaría Distrital de Salud – Seguridad química", url: "https://www.saludcapital.gov.co/Su_Vsa/Fichas/ft_seguridad_quimica.pdf" },
    ],
  },
  {
    id: "lavado-tanques",
    title: "Lavado y desinfección de tanques de agua: por qué y cada cuánto hacerlo",
    date: "2027-05-03",
    author: "Equipo EMINSER",
    categories: ["Lavado de tanques", "Salud", "Mantenimiento"],
    sector: "Residencial, corporativo y entidades públicas",
    service: "Lavado y desinfección de tanques",
    metaDescription: "Por qué es importante lavar y desinfectar los tanques de agua potable, cada cuánto hacerlo y qué incluye un servicio profesional. Guía de EMINSER.",
    keywords: ["lavado de tanques", "desinfección de tanques de agua", "tanques de reserva", "agua potable", "mantenimiento de edificios", "facility management"],
    image: "/images/services/water.jpg",
    imageAlt: "Técnico realizando el lavado y desinfección de un tanque de agua",
    excerpt: "Los tanques acumulan sedimentos, lodo y microorganismos que pueden afectar la calidad del agua que consumen residentes y colaboradores.",
    body: [
      { heading: "Por qué lavar los tanques", paragraphs: ["Aunque el agua llegue potable a la red, al almacenarse puede contaminarse por sedimentos, filtraciones, insectos o falta de mantenimiento. Un tanque sucio puede generar mal olor, color o sabor y favorecer bacterias."] },
      { heading: "Cada cuánto hacerlo", paragraphs: ["El Decreto 1575 de 2007 establece un lavado y desinfección como mínimo cada seis meses para edificios públicos y privados, conjuntos residenciales y edificaciones que reúnen personas. También debe hacerse después de reparaciones o si el agua cambia de características."] },
      { heading: "Qué incluye un servicio profesional", paragraphs: ["El servicio incluye corte de agua con aviso, vaciado, retiro de sedimentos, lavado, desinfección con productos autorizados, enjuague y entrega de certificado. Por ser un espacio confinado, el personal debe estar capacitado y usar protección adecuada."] },
    ],
    sources: [
      { label: "Decreto 1575 de 2007 – Control de calidad del agua", url: "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=30007" },
      { label: "Alcaldía de Bogotá – Pasos para lavar el tanque de agua", url: "https://bogota.gov.co/en/node/178474" },
    ],
  },
  {
    id: "cafeteria-corporativa",
    title: "Servicio de cafetería corporativa: pequeños detalles que mejoran el bienestar",
    date: "2027-05-17",
    author: "Equipo EMINSER",
    categories: ["Cafetería", "Bienestar", "Experiencia del colaborador"],
    sector: "Corporativo y entidades públicas",
    service: "Cafetería",
    metaDescription: "Cómo un buen servicio de cafetería corporativa mejora el bienestar y la imagen de su empresa. Buenas prácticas de EMINSER en aseo y cafetería integral.",
    keywords: ["servicio de cafetería", "cafetería corporativa", "aseo y cafetería", "bienestar laboral", "atención a visitantes", "facility management"],
    image: "/images/services/interior.jpg",
    imageAlt: "Auxiliar de cafetería atendiendo una reunión corporativa",
    excerpt: "Un café bien servido y una cocineta organizada pueden parecer detalles, pero influyen en el bienestar de los colaboradores y en la imagen de la empresa.",
    body: [
      { heading: "Más que servir café", paragraphs: ["Un servicio profesional prepara y sirve bebidas, atiende reuniones y visitantes, organiza cocinetas y controla insumos. Esto mejora la experiencia de colaboradores y la atención a terceros."] },
      { heading: "Buenas prácticas en cafetería", paragraphs: ["Mantenga protocolos de higiene y manipulación de alimentos, controle inventarios y capacite al personal en servicio al cliente y protocolo para reuniones. Un equipo uniformado, amable y discreto marca la diferencia."] },
      { heading: "Aseo y cafetería integral", paragraphs: ["Integrar ambos servicios simplifica la gestión y garantiza estándares homogéneos. EMINSER presta aseo y cafetería integral a empresas y entidades del Estado con personal seleccionado y ANS medibles."] },
    ],
    sources: [
      { label: "Resolución 2674 de 2013 – Buenas prácticas de manipulación", url: "https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=54030" },
      { label: "Colombia Compra Eficiente – Acuerdo Marco de Aseo y Cafetería", url: "https://www.colombiacompra.gov.co/?p=18382" },
    ],
  },
  {
    id: "jardineria-corporativa",
    title: "Jardinería corporativa: cómo mantener zonas verdes sanas todo el año",
    date: "2027-05-31",
    author: "Equipo EMINSER",
    categories: ["Jardinería", "Zonas verdes", "Bienestar"],
    sector: "Corporativo, residencial, zonas francas y entidades públicas",
    service: "Jardinería",
    metaDescription: "Tips de mantenimiento de jardines y zonas verdes corporativas: poda, corte de césped, fertilización y recuperación. Servicio de jardinería de EMINSER.",
    keywords: ["jardinería corporativa", "mantenimiento de zonas verdes", "poda de jardines", "corte de césped", "servicio de jardinería", "facility management"],
    image: "/images/services/gardening.jpg",
    imageAlt: "Jardinero cuidando zonas verdes de un complejo empresarial",
    excerpt: "Las zonas verdes mejoran la imagen y el bienestar de una instalación. Mantenerlas sanas requiere constancia, conocimiento y el equipo adecuado.",
    body: [
      { heading: "Rutinas básicas de mantenimiento", paragraphs: ["El corte regular de césped, la poda de arbustos y árboles pequeños, el perfilado de bordes y el retiro de residuos vegetales forman la base de un jardín ordenado. En épocas de lluvia se requieren más cortes."] },
      { heading: "Tips para jardines más sanos", paragraphs: ["Riegue en horas de baja evaporación, fertilice según el tipo de planta y revise hojas y tallos para detectar plagas o enfermedades. Elija especies adecuadas al clima y la luz de cada zona."] },
      { heading: "Recuperación y renovación", paragraphs: ["Una zona deteriorada puede requerir mejora del suelo, resiembra, trasplante o reemplazo de plantas. EMINSER integra jardinería, maquinaria especializada y mantenimiento ajustado a cada espacio."] },
    ],
    sources: [
      { label: "Alcaldía de Bogotá / Jardín Botánico – Mantenimiento de jardines urbanos", url: "https://bogota.gov.co/mi-ciudad/ambiente/bogota-protege-sus-jardines-urbanos-con-mantenimiento-en-engativa" },
      { label: "Alcaldía de Bogotá / Jardín Botánico – Recuperación de jardineras", url: "https://bogota.gov.co/en/node/280507" },
    ],
  },
  {
    id: "aseo-sostenible",
    title: "Aseo sostenible: prácticas ambientales que reducen costos y cuidan el planeta",
    date: "2027-06-14",
    author: "Equipo EMINSER",
    categories: ["Sostenibilidad", "Gestión ambiental", "ISO 14001"],
    sector: "Corporativo, residencial y entidades públicas",
    service: "Aseo integral y suministro de insumos",
    metaDescription: "Prácticas de aseo sostenible: productos biodegradables, dosificación, ahorro de agua y manejo de residuos. Así aplica EMINSER su sistema de gestión ambiental ISO 14001.",
    keywords: ["aseo sostenible", "limpieza ecológica", "productos biodegradables", "manejo de residuos sólidos", "ISO 14001", "empresa de aseo"],
    image: "/images/services/supplies.jpg",
    imageAlt: "Operaria separando residuos en puntos ecológicos",
    excerpt: "El aseo consume agua, químicos, plásticos y energía. Adoptar prácticas sostenibles reduce costos y responde a las exigencias ambientales de empresas y entidades.",
    body: [
      { heading: "Productos y dosificación responsable", paragraphs: ["Prefiera productos biodegradables o de menor impacto y use sistemas de dosificación. Aplicar la cantidad exacta evita desperdicios, reduce el gasto en insumos y protege las superficies."] },
      { heading: "Ahorro de agua y energía", paragraphs: ["Las fregadoras modernas, los paños de microfibra y las técnicas con mopa húmeda reducen el consumo frente al lavado tradicional. Programar labores con luz natural y apagar equipos también aporta ahorros."] },
      { heading: "Manejo adecuado de residuos sólidos", paragraphs: ["La separación en la fuente facilita el reciclaje. Use blanco para residuos aprovechables, negro para no aprovechables y verde para orgánicos aprovechables según la Resolución 2184 de 2019. EMINSER cuenta con gestión ambiental certificada ISO 14001 y personal capacitado."] },
    ],
    sources: [
      { label: "Ministerio de Ambiente – Código de colores para residuos", url: "https://www.minambiente.gov.co/gobierno-unifica-el-codigo-de-colores-para-la-separacion-de-residuos-en-la-fuente-a-nivel-nacional/" },
      { label: "Ministerio de Ambiente – ABECÉ del código de colores", url: "https://www.minambiente.gov.co/wp-content/uploads/2020/12/CODIGO_COLORES_VFF.pdf" },
    ],
  },
];

export const blogCategories = [...new Set(blogPosts.flatMap((post) => post.categories))].sort((a, b) => a.localeCompare(b, "es"));

export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}

export function normalizeBlogSearch(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
}
