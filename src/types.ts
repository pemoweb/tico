export interface Charla {
  id: string;
  nombre: string;
  descripcion: string;
  ponente: string;
  lugar: string;
  fecha: string; // YYYY-MM-DD
  hora_inicio: string; // HH:mm
  hora_fin: string; // HH:mm
  capacidad: number;
  categoria: 'Tecnología' | 'Ciencia' | 'Negocios' | 'Educación' | 'Taller' | 'General';
}

export interface Asistente {
  id: string;
  dni: string;
  nombre: string;
  apellidos: string;
  email: string;
  telefono?: string;
  institucion?: string;
  fecha_registro: string;
}

export interface Inscripcion {
  id: string;
  charla_id: string;
  asistente_id: string;
  asistio: boolean;
  fecha_inscripcion: string;
}

export type TabType = 'dashboard' | 'charlas' | 'asistentes' | 'inscripciones' | 'busqueda' | 'export_php' | 'sql_console';
