/* Blog del gabinete (SIMULADO). Los artículos siguen el plan de contenidos del Equipo C6:
   mismas temáticas (categorías) y cada uno se difunde en los formatos de cada red.
   Artículo: { id, titulo, categoria, autor (id de SITE.equipo), fecha "AAAA-MM-DD", lectura,
               resumen, publico, icono, imagen?, cuerpo: [bloques], difusion: [], fuentes: [] }
   Bloques del cuerpo: { h: "subtítulo" } | { p: "párrafo" } | { lista: ["..."] } | { cita: "..." } | { consejo: "..." } */
window.SITE.blog = {
  intro: "Artículos para adolescentes, madres, padres y profesionales sobre videojuegos, apuestas, redes sociales y consumo de sustancias: con rigor, sin alarmismo y sin culpar a nadie.",

  categorias: [
    { id: "apuestas", nombre: "Apuestas online", icono: "dado", tono: 18 },
    { id: "videojuegos", nombre: "Videojuegos", icono: "pantalla", tono: 205 },
    { id: "redes", nombre: "Redes sociales", icono: "chat", tono: 280 },
    { id: "sustancias", nombre: "Sustancias", icono: "hoja", tono: 95 },
    { id: "familias", nombre: "Familias", icono: "familia", tono: 165 },
    { id: "gabinete", nombre: "El gabinete por dentro", icono: "corazon", tono: 340 }
  ],

  articulos: [
    {
      id: "fantasy-apuestas",
      titulo: "«Solo es la Fantasy»: cuándo apostar deja de ser un juego",
      categoria: "apuestas", autor: "jose-siles", fecha: "2026-11-28", lectura: 5,
      publico: "Adolescentes y familias",
      resumen: "Sigues toda la Liga, juegas a la Fantasy con dinero y de vez en cuando apuestas desde el móvil. Te contamos qué señales indican que el juego ya no es solo un juego.",
      cuerpo: [
        { p: "Las apuestas deportivas se han colado en la forma de vivir el fútbol. Están en la publicidad, en las camisetas, en los grupos de WhatsApp y en las ligas fantasy con dinero. Por eso muchas veces no se perciben como un riesgo." },
        { p: "Una revisión reciente sobre apuestas deportivas señala que la publicidad y la influencia de los iguales normalizan el juego online entre los jóvenes, sobre todo entre los chicos (Snaychuk et al., 2026)." },
        { h: "Señales de que algo está cambiando" },
        { lista: [
          "Apuestas más dinero o más a menudo de lo que pensabas.",
          "Intentas recuperar lo que has perdido con otra apuesta.",
          "Lo escondes en casa, mientes sobre el dinero o pides prestado.",
          "Te pones de mal humor si no puedes apostar o seguir el resultado.",
          "Dejas de disfrutar del partido si no hay dinero en juego."
        ] },
        { cita: "Que lo haga todo tu grupo no significa que no te esté pasando factura." },
        { h: "Qué puedes hacer hoy" },
        { lista: [
          "Quita las tarjetas asociadas a las apps y activa los límites de depósito.",
          "Pide la autoprohibición en el Registro General de Interdicciones de Acceso al Juego (RGIAJ).",
          "Cuéntaselo a alguien de confianza. Hablarlo quita mucho peso."
        ] },
        { consejo: "Si te reconoces en varias señales, no estás haciendo «algo malo»: te está pasando algo que tiene tratamiento. Una primera consulta sirve para valorarlo sin compromiso." }
      ],
      difusion: ["Vídeo corto en TikTok", "Reel en Instagram", "Ficha de Google: enlace al artículo"],
      fuentes: ["Snaychuk, L., Vieira, J., Picco, C., y Kim, H. S. (2026). Beyond the bet: An updated scoping review on sports gambling. Canadian Journal of Addiction, 17(3), 6-32."]
    },
    {
      id: "cargo-1000-euros",
      titulo: "Un cargo de 1.000 € en la cuenta: qué hacer (y qué no) si sospechas de tu hijo",
      categoria: "familias", autor: "laura-sampedro", fecha: "2026-11-24", lectura: 6,
      publico: "Madres y padres",
      resumen: "Descubrir un gasto que nadie reconoce asusta y enfada. Antes de la bronca, respira: así puedes abrir una conversación que no acabe en portazo.",
      cuerpo: [
        { p: "Es una de las situaciones que más escuchamos en consulta: aparece un cargo en la cuenta, el hijo dice que no ha sido y la casa se convierte en un campo de batalla. Sentir miedo y rabia es normal." },
        { h: "Lo que no suele funcionar" },
        { lista: [
          "Empezar con acusaciones o con un interrogatorio.",
          "Castigos muy duros decididos en caliente.",
          "Comparar con otros hijos o con los hijos de los amigos."
        ] },
        { h: "Lo que sí ayuda" },
        { lista: [
          "Elegir un momento tranquilo y describir lo que habéis visto, sin juzgar.",
          "Preguntar y escuchar más de lo que habláis.",
          "Acordar juntos medidas concretas: sin tarjetas en el móvil, límites de gasto, control parental pactado.",
          "Mantener el mismo mensaje entre los dos adultos."
        ] },
        { cita: "La mano dura sin entender qué está pasando rara vez funciona. Entender primero, poner límites después." },
        { p: "Desde las terapias contextuales trabajamos también con lo que sentís vosotros: la culpa, la vergüenza ante los demás o el cansancio. Cuidaros es parte del tratamiento de vuestro hijo." },
        { consejo: "No es un fallo vuestro como padres y no sois los únicos. Si queréis, podéis venir primero solos a una sesión de orientación familiar." }
      ],
      difusion: ["Publicación en Facebook", "Grupo de familias en Facebook", "Carrusel en Instagram"],
      fuentes: []
    },
    {
      id: "videojuegos-notas",
      titulo: "Videojuegos y notas: lo que dice la evidencia, sin alarmismo",
      categoria: "videojuegos", autor: "jesus-sierra", fecha: "2026-11-19", lectura: 4,
      publico: "Familias y centros educativos",
      resumen: "Un metaanálisis de 2026 encuentra una relación pequeña entre el uso problemático de videojuegos y el rendimiento académico. Te explicamos cómo leer ese dato.",
      cuerpo: [
        { p: "«Desde que juega tanto, ha bajado las notas». Es una frase muy habitual en las familias que nos escriben. ¿Qué dice la investigación?" },
        { h: "El dato" },
        { p: "Un metaanálisis publicado en 2026 encontró que, en adolescentes, un mayor riesgo de uso problemático de videojuegos se asocia con un rendimiento académico algo menor, aunque el efecto es pequeño (Paterna et al., 2026)." },
        { h: "Cómo leerlo" },
        { lista: [
          "Es una asociación: no demuestra que los videojuegos causen peores notas.",
          "La relación puede ir en ambos sentidos: quien tiene dificultades en clase puede refugiarse más en el juego.",
          "Lo importante no son las horas exactas, sino lo que el juego desplaza: sueño, estudio, deporte o amigos."
        ] },
        { cita: "Mejor observar y hablar que prohibir por miedo." },
        { h: "Ideas para casa" },
        { lista: [
          "Interesaos por el juego: preguntad a qué juega, con quién y qué le gusta.",
          "Pactad horarios y un lugar común para la consola, sobre todo por la noche.",
          "Ofreced alternativas de ocio que le apetezcan de verdad."
        ] },
        { consejo: "Si el juego ocupa casi todo su tiempo libre o hay discusiones diarias por él, conviene una valoración profesional." }
      ],
      difusion: ["Reel en Instagram", "Charla para centros educativos (Ponencias y talleres)"],
      fuentes: ["Paterna, A., Alcaraz-Ibáñez, M., Diaz-Carrasco, A. F., y Griffiths, M. D. (2026). Problematic videogame use and academic achievement: A systematic review and meta-analysis. Educational Research Review, 53, 100835."]
    },
    {
      id: "redes-horas",
      titulo: "¿Cuántas horas llevas hoy? Señales de que las redes te están ganando",
      categoria: "redes", autor: "laura-sanchez-beato", fecha: "2026-11-14", lectura: 4,
      publico: "Adolescentes",
      resumen: "No es cuestión de minutos exactos, sino de lo que dejas de hacer por estar conectado. Un pequeño test y tres retos para esta semana.",
      cuerpo: [
        { p: "Según el Observatorio Español de las Drogas y las Adicciones, el 15,3 % de los estudiantes de 14 a 18 años presenta un posible uso problemático de las redes sociales (OEDA, 2025)." },
        { h: "Hazte estas preguntas" },
        { lista: [
          "¿Abres las redes sin darte cuenta, nada más despertarte?",
          "¿Te cuesta parar aunque te lo hayas propuesto?",
          "¿Has dejado de quedar, de entrenar o de dormir bien por estar conectado?",
          "¿Te sientes peor contigo después de un rato en redes?"
        ] },
        { h: "Tres retos para esta semana" },
        { lista: [
          "Una tarde sin notificaciones. Observa cómo te sientes.",
          "El móvil fuera de la habitación por la noche.",
          "Deja de seguir las cuentas que te hacen sentir mal."
        ] },
        { cita: "Si te cuesta mucho, no es falta de fuerza de voluntad: las apps están diseñadas para engancharte." },
        { consejo: "Si te reconoces en varias preguntas, cuéntaselo a alguien de confianza o escríbenos." }
      ],
      difusion: ["Vídeo corto en TikTok", "Historia con encuesta en Instagram"],
      fuentes: ["Observatorio Español de las Drogas y las Adicciones. (2025). Informe sobre adicciones comportamentales y otros trastornos adictivos 2025: Resumen ejecutivo. Ministerio de Sanidad."]
    },
    {
      id: "que-es-adiccion",
      titulo: "¿Qué es una adicción y por qué se mantiene? Guía para familias",
      categoria: "familias", autor: "laura-sanchez-beato", fecha: "2026-11-10", lectura: 7,
      publico: "Madres, padres y profesionales que derivan",
      resumen: "Una explicación clara para entender qué le pasa a tu hijo o hija, por qué le cuesta tanto parar y qué medidas educativas ayudan de verdad.",
      cuerpo: [
        { h: "Cuándo hablamos de adicción" },
        { p: "Hablamos de adicción cuando hay pérdida de control, la conducta ocupa cada vez más espacio y continúa a pesar de sus consecuencias. Puede haber sustancia (alcohol, cannabis, nicotina) o no (videojuegos, apuestas, redes sociales, compras)." },
        { h: "Por qué se mantiene" },
        { p: "A corto plazo, la conducta alivia, entretiene o conecta con los amigos. A largo plazo trae problemas. Desde la terapia cognitivo-conductual buscamos entender esa función: qué consigue el adolescente con la conducta y cómo puede conseguirlo de otra forma." },
        { h: "Qué ayuda en casa" },
        { lista: [
          "Normas claras, pocas y pactadas.",
          "Coherencia entre los adultos.",
          "Alternativas de ocio que refuercen otras partes de su vida.",
          "Una comunicación que no humille ni etiquete."
        ] },
        { cita: "Una adicción no define a tu hijo. Es un problema que tiene, no lo que es." },
        { consejo: "¿Quieres una versión para imprimir? Pídela en consulta o en nuestros talleres para familias." }
      ],
      difusion: ["Guía descargable en la web", "Grupo de familias en Facebook"],
      fuentes: []
    },
    {
      id: "vapeo-cannabis",
      titulo: "Vapeo y cannabis en adolescentes: mitos que conviene desmontar",
      categoria: "sustancias", autor: "jose-siles", fecha: "2026-11-05", lectura: 5,
      publico: "Adolescentes y familias",
      resumen: "«Es solo vapor», «es natural», «todo el mundo lo hace». Repasamos las frases que más escuchamos en consulta y qué hay detrás de cada una.",
      cuerpo: [
        { p: "El vapeo y el cannabis aparecen a menudo juntos en la adolescencia, en el mismo grupo y los mismos planes. Muchas veces se consumen con ideas equivocadas sobre sus riesgos." },
        { h: "«Es solo vapor»" },
        { p: "La mayoría de los vapeadores llevan nicotina, una sustancia muy adictiva, y otros compuestos que se inhalan. Que no huela a tabaco no significa que no tenga efectos." },
        { h: "«Es natural, no puede ser malo»" },
        { p: "Que algo venga de una planta no lo hace inocuo. En la adolescencia el cerebro sigue madurando, y el consumo frecuente de cannabis puede afectar a la memoria, la motivación y el estado de ánimo." },
        { h: "«Todo el mundo lo hace»" },
        { p: "Solemos sobreestimar cuánta gente consume. Muchos adolescentes no lo hacen, aunque se note menos." },
        { h: "Señales para las familias" },
        { lista: [
          "Cambios bruscos de amigos, horarios o rendimiento.",
          "Apatía, irritabilidad o aislamiento.",
          "Gastos que no cuadran."
        ] },
        { consejo: "Si te preocupa, habla sin sermones: pregunta qué le aporta y escucha. Nosotros os ayudamos a preparar esa conversación." }
      ],
      difusion: ["Vídeo corto en TikTok", "Carrusel en Instagram"],
      fuentes: []
    },
    {
      id: "primera-cita",
      titulo: "Así es una primera cita en el gabinete",
      categoria: "gabinete", autor: "laura-sampedro", fecha: "2026-10-30", lectura: 3,
      publico: "Familias que se plantean pedir ayuda",
      imagen: "assets/gabinete/amueblada-despacho-a.jpg",
      resumen: "Qué pasa cuando venís por primera vez, cuánto dura y qué podéis esperar. Sin juicios y sin compromiso.",
      cuerpo: [
        { p: "Dar el paso cuesta. Por eso queremos que sepáis exactamente qué vais a encontrar." },
        { h: "Paso a paso" },
        { lista: [
          "Os recibimos en la sala de espera, a pie de calle, en la Avinguda de les Corts Valencianes.",
          "Hablamos primero con la familia y después con el adolescente a solas, si está de acuerdo.",
          "Recogemos la historia, resolvemos dudas y acordamos los primeros objetivos.",
          "La sesión dura unos 60 minutos."
        ] },
        { h: "Después de la primera cita" },
        { p: "Seguimos en contacto: os enviamos un resumen de los acuerdos y estamos disponibles para dudas entre sesiones. Todo lo que se cuenta en consulta está protegido por el secreto profesional." },
        { consejo: "Si vuestro hijo no quiere venir, podéis empezar vosotros. Es más habitual de lo que parece." }
      ],
      difusion: ["Reel en Instagram", "Ficha de Google: publicación"],
      fuentes: []
    },
    {
      id: "taller-pantallas",
      titulo: "Taller gratuito para familias: pantallas en casa sin guerras",
      categoria: "gabinete", autor: "jesus-sierra", fecha: "2026-10-24", lectura: 2,
      publico: "Madres y padres",
      imagen: "assets/gabinete/amueblada-sala-2.jpg",
      resumen: "Un sábado al mes abrimos el gabinete para familias con hijos adolescentes. Plazas limitadas.",
      cuerpo: [
        { p: "Muchas familias nos cuentan que las pantallas son la principal fuente de discusiones en casa. Por eso organizamos este taller práctico." },
        { h: "Qué veremos" },
        { lista: [
          "Por qué se mantiene una conducta adictiva.",
          "Cómo pactar normas que se cumplan.",
          "Cómo acercarte a tu hijo o hija sin sermones.",
          "Espacio para dudas y experiencias entre familias."
        ] },
        { p: "Lo imparte nuestro equipo de psicólogos especializados en adicciones en adolescentes. Puedes apuntarte desde Pedir cita o escribirnos por Instagram." },
        { consejo: "No hace falta que tu hijo tenga un problema: el taller también es preventivo." }
      ],
      difusion: ["Grupo de familias en Facebook", "Carrusel en Instagram", "Web: sección Ponencias y talleres"],
      fuentes: []
    }
  ]
};
