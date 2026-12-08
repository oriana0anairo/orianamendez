import type { Recognition } from "./types";

/**
 * Reconocimientos recibidos de empresas o equipos: cartas, menciones y
 * premios. Es la validación externa del trabajo, distinta de la formación
 * que recogen los certificados.
 *
 * La sección se oculta sola mientras esta lista esté vacía.
 *
 * Nota sobre `image`: a diferencia de los certificados, una carta puede
 * contener comentarios internos que no conviene publicar. Por eso la imagen
 * es opcional y la tarjeta se sostiene con la cita y la firma.
 */
export const recognitions: Recognition[] = [
  {
    slug: "nelumbo-2023",
    organization: "Nelumbo Consultores",
    title: "Carta de reconocimiento",
    issuedAt: "2023-12-19",
    quote: "Tu trabajo es clave para el éxito de nuestro equipo",
    description:
      "Reconocimiento al cierre del año por el esfuerzo, compromiso y dedicación demostrados en las tareas asignadas, y por el aporte al crecimiento de la compañía.",
    signatories: [
      { name: "Marcel Mauricio Molina Monsalve", role: "Director General" },
      { name: "Dahyana Carolina Nimo Parra", role: "Directora de Operaciones" },
    ],
  },
];
