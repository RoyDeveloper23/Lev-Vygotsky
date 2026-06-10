export interface Comunicado {
  id: string;
  titulo: string;
  cuerpo: string;
  autor: string;
  alcance: "general" | string; // "general" or curso name like "7mo de Básica"
  fecha: string;
}

export const CURSOS = [
  "Inicial 1",
  "Inicial 2",
  "1ro de Básica",
  "2do de Básica",
  "3ro de Básica",
  "4to de Básica",
  "5to de Básica",
  "6to de Básica",
  "7mo de Básica",
  "8vo de Básica",
  "9no de Básica",
  "10mo de Básica",
];

export const MOCK_COMUNICADOS: Comunicado[] = [
  {
    id: "1",
    titulo: "Inicio del año lectivo 2024-2025",
    cuerpo:
      "Estimada comunidad educativa, nos complace informarles que el año lectivo 2024-2025 iniciará el lunes 5 de septiembre. Se solicita puntualidad y presentación del uniforme completo. ¡Bienvenidos de regreso!",
    autor: "Dirección General",
    alcance: "general",
    fecha: "2024-08-28",
  },
  {
    id: "2",
    titulo: "Jornada de Integración Familiar — Sábado 14 de septiembre",
    cuerpo:
      "Cordialmente invitamos a todas las familias a participar en nuestra Jornada de Integración. El evento se realizará en las instalaciones del colegio de 09:00 a 13:00. Se servirá un refrigerio. Confirmar asistencia hasta el jueves 12.",
    autor: "Inspectoría General",
    alcance: "general",
    fecha: "2024-09-09",
  },
  {
    id: "3",
    titulo: "Recordatorio: Entrega de proyectos de Ciencias Naturales",
    cuerpo:
      "Se recuerda a los estudiantes de 7mo de Básica que el proyecto de Ciencias Naturales sobre ecosistemas debe ser entregado el próximo miércoles 18 de septiembre. El trabajo debe incluir portada, desarrollo e infografía. Cualquier consulta escribir al correo del docente.",
    autor: "Prof. Ramírez — Ciencias Naturales",
    alcance: "7mo de Básica",
    fecha: "2024-09-11",
  },
  {
    id: "4",
    titulo: "Actividad de Matemáticas: Feria del Cálculo Mental",
    cuerpo:
      "El aula de 7mo de Básica participará en la Feria del Cálculo Mental el viernes 20 de septiembre. Los estudiantes deben practicar las tablas de multiplicar y operaciones básicas. Se elegirán 3 representantes para la fase interinstitucional.",
    autor: "Prof. Mendoza — Matemáticas",
    alcance: "7mo de Básica",
    fecha: "2024-09-13",
  },
  {
    id: "5",
    titulo: "Suspensión de clases — Feriado Nacional",
    cuerpo:
      "Informamos que los días 9 y 10 de octubre no habrá clases debido a las festividades de la Independencia de Guayaquil. Las actividades académicas se reanudarán normalmente el martes 11 de octubre.",
    autor: "Dirección General",
    alcance: "general",
    fecha: "2024-10-03",
  },
];
