import { PracticeArea } from './types';

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'laboral',
    title: 'Derecho Laboral',
    description: 'Asesoría integral en relaciones laborales, seguridad social y defensa del trabajador.',
    icon: 'briefcase',
    longDescription: 'Especialista en procesos de despido injustificado, acoso laboral, liquidaciones, aportes a seguridad social y representación ante el Ministerio del Trabajo.'
  },
  {
    id: 'victimas',
    title: 'Ley de Víctimas y Tierras',
    description: 'Representación en procesos de reparación administrativa y restitución de tierras.',
    icon: 'map',
    longDescription: 'Acompañamiento a víctimas del conflicto armado en procesos de restitución de tierras, formalización de la propiedad rural y trámites ante la Unidad de Restitución de Tierras.'
  },
  {
    id: 'estatal',
    title: 'Contratación Estatal',
    description: 'Gestión de licitaciones y asesoría en convenios con el sector público colombiano.',
    icon: 'file-text',
    longDescription: 'Consultoría en procesos de selección (licitaciones, mínima cuantía, selección abreviada), ejecución contractual, liquidación y procesos de responsabilidad fiscal.'
  },
  {
    id: 'civil',
    title: 'Derecho Civil',
    description: 'Contratos, responsabilidad civil contractual y extracontractual.',
    icon: 'home',
    longDescription: 'Gestión de procesos de pertenencia, sucesiones, responsabilidad civil médica y accidentes de tránsito, redacción de contratos y cumplimiento de obligaciones.'
  },
  {
    id: 'familia',
    title: 'Derecho de Familia',
    description: 'Soluciones legales en divorcios, alimentos y custodia de menores.',
    icon: 'users',
    longDescription: 'Asesoría en divorcios de mutuo acuerdo o contenciosos, fijación de cuota alimentaria, régimen de visitas, sucesiones y procesos de interdicción.'
  }
];
