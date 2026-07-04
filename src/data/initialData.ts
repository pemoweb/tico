import { Charla, Asistente, Inscripcion } from '../types';

export const INITIAL_CHARLAS: Charla[] = [
  {
    id: 'ch-1',
    nombre: 'Arquitectura PHP 8 y Buenas Prácticas con PDO',
    descripcion: 'Desarrollo seguro, consultas preparadas, inyección SQL y optimización de bases de datos MySQL y SQLite en entornos sin conexión a internet.',
    ponente: 'Dr. Alejandro Martínez',
    lugar: 'Auditorio Principal A - Edificio Tecnológico',
    fecha: '2026-07-15',
    hora_inicio: '10:00',
    hora_fin: '11:30',
    capacidad: 120,
    categoria: 'Tecnología'
  },
  {
    id: 'ch-2',
    nombre: 'Diseño de Interfaces Modernas con Tailwind CSS Offline',
    descripcion: 'Cómo empaquetar librerías CSS/JS autoalojadas para sistemas gubernamentales, empresariales o educativos en redes aisladas (Intranet).',
    ponente: 'Ing. Laura Gómez Silva',
    lugar: 'Sala de Conferencias B2',
    fecha: '2026-07-15',
    hora_inicio: '12:00',
    hora_fin: '13:30',
    capacidad: 80,
    categoria: 'Tecnología'
  },
  {
    id: 'ch-3',
    nombre: 'Búsqueda en Vivo en Javascript Puro (Vanilla JS)',
    descripcion: 'Técnicas de filtrado instantáneo en tablas HTML sin librerías pesadas, optimización del DOM y rendimiento en navegadores heredados.',
    ponente: 'Carlos Mendoza',
    lugar: 'Laboratorio Informático 1',
    fecha: '2026-07-16',
    hora_inicio: '09:30',
    hora_fin: '11:00',
    capacidad: 50,
    categoria: 'Taller'
  },
  {
    id: 'ch-4',
    nombre: 'Bases de Datos Relacionales: MySQL vs SQLite en Edge',
    descripcion: 'Análisis comparativo de motores de bases de datos relacionales, respaldos automatizados e integridad referencial (CRUD avanzado).',
    ponente: 'Dra. Sofía Navarro',
    lugar: 'Auditorio Principal A - Edificio Tecnológico',
    fecha: '2026-07-16',
    hora_inicio: '16:00',
    hora_fin: '17:30',
    capacidad: 150,
    categoria: 'Ciencia'
  }
];

export const INITIAL_ASISTENTES: Asistente[] = [
  {
    id: 'as-1',
    dni: '12345678Z',
    nombre: 'Javier',
    apellidos: 'Fernández López',
    email: 'jfernandez@universidad.edu',
    telefono: '+34 612 345 678',
    institucion: 'Universidad Politécnica',
    fecha_registro: '2026-07-01 10:15'
  },
  {
    id: 'as-2',
    dni: '87654321X',
    nombre: 'Elena',
    apellidos: 'Ruiz Morales',
    email: 'elena.ruiz@tecnosolutions.com',
    telefono: '+34 699 112 233',
    institucion: 'TecnoSolutions S.L.',
    fecha_registro: '2026-07-01 11:30'
  },
  {
    id: 'as-3',
    dni: '45678912M',
    nombre: 'Marco Antonio',
    apellidos: 'Vargas Peña',
    email: 'mvargas@innova.org',
    telefono: '+34 655 443 322',
    institucion: 'Centro de Innovación Local',
    fecha_registro: '2026-07-02 09:00'
  },
  {
    id: 'as-4',
    dni: '98765432B',
    nombre: 'Lucía',
    apellidos: 'Serrano Gil',
    email: 'lserrano@gmail.com',
    telefono: '+34 633 887 766',
    institucion: 'Freelance Developer',
    fecha_registro: '2026-07-02 14:20'
  },
  {
    id: 'as-5',
    dni: '56781234K',
    nombre: 'Roberto',
    apellidos: 'Molina Castro',
    email: 'rmolina@empresas-unidas.es',
    telefono: '+34 677 001 122',
    institucion: 'Empresas Unidas',
    fecha_registro: '2026-07-03 08:45'
  }
];

export const INITIAL_INSCRIPCIONES: Inscripcion[] = [
  { id: 'ins-1', charla_id: 'ch-1', asistente_id: 'as-1', asistio: true, fecha_inscripcion: '2026-07-01 10:30' },
  { id: 'ins-2', charla_id: 'ch-1', asistente_id: 'as-2', asistio: false, fecha_inscripcion: '2026-07-01 12:00' },
  { id: 'ins-3', charla_id: 'ch-2', asistente_id: 'as-1', asistio: true, fecha_inscripcion: '2026-07-01 10:32' },
  { id: 'ins-4', charla_id: 'ch-2', asistente_id: 'as-3', asistio: true, fecha_inscripcion: '2026-07-02 09:15' },
  { id: 'ins-5', charla_id: 'ch-3', asistente_id: 'as-4', asistio: false, fecha_inscripcion: '2026-07-02 14:25' },
  { id: 'ins-6', charla_id: 'ch-4', asistente_id: 'as-5', asistio: true, fecha_inscripcion: '2026-07-03 09:00' },
  { id: 'ins-7', charla_id: 'ch-4', asistente_id: 'as-2', asistio: false, fecha_inscripcion: '2026-07-03 11:00' }
];
