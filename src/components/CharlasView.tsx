import React, { useState } from 'react';
import { Charla, Inscripcion } from '../types';
import { Plus, Edit2, Trash2, MapPin, Clock, User, Search, Tag, X, Download, Printer, AlertTriangle } from 'lucide-react';
import { exportCharlasToExcel, printCharlasPDF } from '../utils/exportUtils';

interface CharlasViewProps {
  charlas: Charla[];
  inscripciones: Inscripcion[];
  onAddCharla: (charla: Omit<Charla, 'id'>) => void;
  onUpdateCharla: (charla: Charla) => void;
  onDeleteCharla: (id: string) => void;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
}

export const CharlasView: React.FC<CharlasViewProps> = ({
  charlas,
  inscripciones,
  onAddCharla,
  onUpdateCharla,
  onDeleteCharla,
  isModalOpen,
  setIsModalOpen
}) => {
  const [editingCharla, setEditingCharla] = useState<Charla | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Form states
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [ponente, setPonente] = useState('');
  const [lugar, setLugar] = useState('');
  const [fecha, setFecha] = useState('2026-07-15');
  const [horaInicio, setHoraInicio] = useState('10:00');
  const [horaFin, setHoraFin] = useState('11:30');
  const [capacidad, setCapacidad] = useState('100');
  const [categoria, setCategoria] = useState<Charla['categoria']>('Tecnología');

  const openNewModal = () => {
    setEditingCharla(null);
    setNombre('');
    setDescripcion('');
    setPonente('');
    setLugar('');
    setFecha('2026-07-15');
    setHoraInicio('10:00');
    setHoraFin('11:30');
    setCapacidad('100');
    setCategoria('Tecnología');
    setIsModalOpen(true);
  };

  const openEditModal = (c: Charla) => {
    setEditingCharla(c);
    setNombre(c.nombre);
    setDescripcion(c.descripcion);
    setPonente(c.ponente);
    setLugar(c.lugar);
    setFecha(c.fecha);
    setHoraInicio(c.hora_inicio);
    setHoraFin(c.hora_fin);
    setCapacidad(c.capacidad.toString());
    setCategoria(c.categoria);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !lugar.trim() || !fecha) return;

    if (editingCharla) {
      onUpdateCharla({
        ...editingCharla,
        nombre,
        descripcion,
        ponente,
        lugar,
        fecha,
        hora_inicio: horaInicio,
        hora_fin: horaFin,
        capacidad: parseInt(capacidad, 10) || 50,
        categoria
      });
    } else {
      onAddCharla({
        nombre,
        descripcion,
        ponente,
        lugar,
        fecha,
        hora_inicio: horaInicio,
        hora_fin: horaFin,
        capacidad: parseInt(capacidad, 10) || 50,
        categoria
      });
    }
    setIsModalOpen(false);
  };

  const filtered = charlas.filter(c =>
    c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.ponente.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.lugar.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const hoy = new Date().toISOString().slice(0, 10);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">1. Registro de Charlas a Realizar</h1>
          <p className="text-sm text-slate-500">
            Administra el nombre, descripción, lugar, fecha y horarios (CRUD con persistencia SQL)
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <button
            onClick={() => exportCharlasToExcel(charlas, inscripciones)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-3.5 py-2.5 rounded-lg shadow-sm transition flex items-center gap-2 text-sm"
            title="Exportar listado a Excel (.CSV)"
          >
            <Download className="w-4 h-4" />
            Excel
          </button>
          <button
            onClick={() => printCharlasPDF(charlas, inscripciones)}
            className="bg-slate-800 hover:bg-slate-700 text-white font-medium px-3.5 py-2.5 rounded-lg shadow-sm transition flex items-center gap-2 text-sm border border-slate-700"
            title="Imprimir o Exportar reporte a PDF"
          >
            <Printer className="w-4 h-4" />
            PDF
          </button>
          <button
            onClick={openNewModal}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2.5 rounded-lg shadow-sm transition flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            + Registrar Nueva Charla
          </button>
        </div>
      </div>

      {/* Barra de filtrado */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por título, ponente, lugar o categoría..."
            className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">
          Mostrando <strong className="text-slate-800">{filtered.length}</strong> de {charlas.length} charla(s)
        </div>
      </div>

      {/* Grid de Charlas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((c) => {
          const insCount = inscripciones.filter(i => i.charla_id === c.id).length;
          const pct = Math.min(Math.round((insCount / c.capacidad) * 100), 100);
          const isVencida = c.fecha < hoy;
          return (
            <div
              key={c.id}
              className={`bg-white rounded-xl border shadow-sm hover:shadow-md transition flex flex-col justify-between overflow-hidden ${
                isVencida ? 'border-red-200 bg-red-50/20' : 'border-slate-200'
              }`}
            >
              <div>
                <div className={`p-5 border-b flex items-start justify-between gap-3 ${
                  isVencida ? 'border-red-100 bg-red-50/50' : 'border-slate-100 bg-slate-50/50'
                }`}>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                        <Tag className="w-3 h-3" />
                        {c.categoria}
                      </span>
                      {isVencida ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-800 border border-red-300">
                          <AlertTriangle className="w-3 h-3 text-red-600" />
                          VENCIDA / FINALIZADA
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
                          Vigente
                        </span>
                      )}
                    </div>
                    <h3 className={`text-lg font-bold leading-snug ${isVencida ? 'text-slate-700 line-through decoration-red-400/60' : 'text-slate-900'}`}>{c.nombre}</h3>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => openEditModal(c)}
                      title="Editar charla"
                      className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`¿Estás seguro de eliminar la charla "${c.nombre}"?`)) {
                          onDeleteCharla(c.id);
                        }
                      }}
                      title="Eliminar charla"
                      className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-5 space-y-3 text-sm">
                  <p className="text-slate-600 text-xs line-clamp-3 italic">
                    &ldquo;{c.descripcion || 'Sin descripción especificada.'}&rdquo;
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-100 text-slate-700">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>Ponente: <strong className="text-slate-900">{c.ponente}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>Lugar: <strong className="text-slate-900">{c.lugar}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>Fecha: <strong className="text-slate-900">{c.fecha}</strong> ({c.hora_inicio} - {c.hora_fin})</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-500">Inscritos: </span>
                  <strong className="text-slate-900">{insCount}</strong> / {c.capacidad} ({pct}%)
                </div>
                <div className="w-24 bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full ${pct >= 100 ? 'bg-red-500' : pct > 80 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                    style={{ width: `${pct}%` }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="col-span-1 md:col-span-2 bg-white border border-dashed border-slate-300 rounded-xl p-12 text-center text-slate-500">
            No hay charlas registradas que coincidan con la búsqueda. Puedes registrar una nueva arriba.
          </div>
        )}
      </div>

      {/* Modal para Crear/Editar Charla */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full overflow-hidden border border-slate-200">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-lg">
                {editingCharla ? 'Editar Charla' : 'Registrar Nueva Charla a Realizar'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Nombre de la Charla *</label>
                  <input
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej: Arquitectura Limpia en PHP"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Ponente / Conferenciante *</label>
                  <input
                    type="text"
                    required
                    value={ponente}
                    onChange={(e) => setPonente(e.target.value)}
                    placeholder="Ej: Dr. Roberto Gómez"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Lugar / Sala *</label>
                  <input
                    type="text"
                    required
                    value={lugar}
                    onChange={(e) => setLugar(e.target.value)}
                    placeholder="Ej: Auditorio Principal B"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Categoría</label>
                  <select
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="Tecnología">Tecnología</option>
                    <option value="Ciencia">Ciencia</option>
                    <option value="Negocios">Negocios</option>
                    <option value="Educación">Educación</option>
                    <option value="Taller">Taller</option>
                    <option value="General">General</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Fecha *</label>
                  <input
                    type="date"
                    required
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Hora Inicio</label>
                  <input
                    type="time"
                    value={horaInicio}
                    onChange={(e) => setHoraInicio(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Hora Fin</label>
                  <input
                    type="time"
                    value={horaFin}
                    onChange={(e) => setHoraFin(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Capacidad / Aforo Máximo</label>
                <input
                  type="number"
                  min="1"
                  value={capacidad}
                  onChange={(e) => setCapacidad(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Descripción de la Charla</label>
                <textarea
                  rows={3}
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  placeholder="Detalles sobre los temas a tratar, objetivos y público objetivo..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-sm transition"
                >
                  {editingCharla ? 'Guardar Cambios' : '+ Crear Charla'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
