/**
 * Tipos del contenido del portafolio.
 *
 * Toda la información del sitio (proyectos, experiencia, certificados, etc.)
 * vive en `app/data` como datos tipados. Los componentes solo se encargan de
 * renderizar: para actualizar el portafolio basta con editar estos datos.
 */

/** Fecha en formato ISO corto: `YYYY-MM` o `YYYY-MM-DD`. */
export type IsoDate = string;

export type Project = {
  /** Identificador estable y único. Se usa como `key` en React. */
  slug: string;
  title: string;
  description: string;
  /** Tecnologías principales, en orden de relevancia. */
  tech: string[];
  repositoryUrl?: string;
  /** URL de la aplicación desplegada, si existe. */
  demoUrl?: string;
  /** Los proyectos destacados se muestran primero. */
  featured?: boolean;
};

export type ExperienceItem = {
  slug: string;
  role: string;
  company: string;
  /** Ej: "Remoto", "Caracas, Venezuela". */
  location?: string;
  startDate: IsoDate;
  /** Omitir cuando el puesto sigue vigente: se muestra "Actualidad". */
  endDate?: IsoDate;
  description: string;
  /** Logros concretos y medibles, uno por línea. */
  achievements?: string[];
  tech?: string[];
};

export type SkillLevel = "Avanzado" | "Intermedio" | "Básico";

export type Skill = {
  name: string;
  /** Omitir el nivel cuando no aporta información relevante. */
  level?: SkillLevel;
};

export type SkillGroup = {
  title: string;
  skills: Skill[];
};

export type CertificateCategory =
  | "Backend"
  | "Frontend"
  | "Arquitectura"
  | "DevOps e Infraestructura"
  | "Inteligencia Artificial"
  | "Idiomas"
  | "Habilidades complementarias";

/** Qué acredita el documento: un curso aprobado o la asistencia a un taller. */
export type CertificateKind = "aprobado" | "asistencia";

export type Certificate = {
  slug: string;
  title: string;
  issuer: string;
  /** Fecha de aprobación. Los certificados se ordenan del más reciente al más antiguo. */
  issuedAt: IsoDate;
  /** Ruta dentro de `public`, ej: "/certificates/java-spring.jpg". */
  image: string;
  category: CertificateCategory;
  /** Por omisión, "aprobado": cambia solo el texto que acompaña a la fecha. */
  kind?: CertificateKind;
  /** URL pública de verificación del certificado, si existe. */
  credentialUrl?: string;
};

/** Niveles del Marco Común Europeo de Referencia (MCER). */
export type LanguageLevel = "Nativo" | "C2" | "C1" | "B2" | "B1" | "A2" | "A1";

export type Language = {
  name: string;
  level: LanguageLevel;
  /** Detalle opcional: "Lectura técnica fluida", "En formación", etc. */
  note?: string;
};

export type Signatory = {
  name: string;
  /** Cargo de quien firma, tal como aparece en el documento. */
  role: string;
};

export type Recognition = {
  slug: string;
  /** Organización que emite el reconocimiento. */
  organization: string;
  /** Qué es el documento, ej: "Carta de reconocimiento". */
  title: string;
  issuedAt: IsoDate;
  /** Cita textual destacada del documento, sin comillas. */
  quote: string;
  /** Por qué se otorgó, en una o dos frases. */
  description?: string;
  /** Quiénes firman el documento. */
  signatories?: Signatory[];
  /** Ruta de la imagen del documento en `public`, si se decide publicarlo. */
  image?: string;
};

export type ContactLink = {
  label: string;
  href: string;
  /** Texto accesible para lectores de pantalla y atributo `title`. */
  description: string;
};
