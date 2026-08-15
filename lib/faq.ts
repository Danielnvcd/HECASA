import { contact, openingHours } from "./site";

/**
 * Preguntas frecuentes.
 *
 * Existen por dos motivos, y el segundo es el que manda en cómo están
 * escritas. El primero es el visitante. El segundo es que los buscadores con
 * inteligencia artificial —y los asistentes que la gente usa para pedir
 * recomendaciones— citan mucho mejor un texto que responde una pregunta
 * concreta de forma directa que un párrafo de presentación. Por eso cada
 * respuesta empieza por la respuesta, no por el contexto.
 *
 * Todas salen de datos ya confirmados en el resto del sitio. Nada de precios
 * ni de plazos: eso sigue sin confirmarse y aquí no se inventa.
 */
export const faq = [
  {
    question: "¿Qué zona cubren?",
    answer:
      "Puebla capital y su zona metropolitana, incluidas San Andrés Cholula y San Pedro Cholula. El taller está en San Bernardino Tlaxcalancingo, y fabricamos e instalamos en sitio.",
  },
  {
    question: "¿Hacen herrería y carpintería en el mismo taller?",
    answer:
      "Sí, y el nombre viene de ahí: HErrería y CArpintería. Una escalera con estructura de metal y huella de madera, un mueble con base de acero o un portón con tablero se resuelven completos aquí, sin coordinar dos talleres ni repartir culpas por un ajuste de milímetros.",
  },
  {
    question: "¿Venden muebles de catálogo?",
    answer:
      "No. Todo se fabrica por encargo. Lo que se construye depende de las medidas del espacio, del uso que va a tener la pieza y del presupuesto; no hay módulos fijos.",
  },
  {
    question: "¿Instalan lo que fabrican?",
    answer:
      "Sí. Quien montó la pieza en el taller es quien la ajusta en sitio, y eso acorta la lista de detalles pendientes al final de la obra.",
  },
  {
    question: "¿Qué necesitan para darme una cotización?",
    answer:
      "Qué mueble es, dónde va y con qué medidas aproximadas. Con eso se hace un primer estimado; las medidas exactas se toman después en el sitio.",
  },
  {
    question: "¿Cómo los contacto y en qué horario atienden?",
    answer: `Por correo, en ${contact.email.value}, o con el formulario de la página de contacto. Horario del taller: ${openingHours.texto.toLowerCase()}. Domingo cerrado.`,
  },
] as const;
