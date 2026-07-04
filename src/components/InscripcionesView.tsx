import React, { useState } from 'react';
import { Charla, Asistente, Inscripcion } from '../types';
import { CheckSquare, UserPlus, Trash2, CheckCircle, Clock, Search, MapPin, Calendar, Award } from 'lucide-react';

interface InscripcionesViewProps {
  charlas: Charla[];
  asistentes: Asistente[];
  inscripciones: Inscripcion[];
  onEnroll: (charlaId: string, asistenteId: string) => boolean;
  onToggleCheckin: (inscripcionId: string) => void;
  onRemoveEnrollment: (inscripcionId: string) => void;
}

export const InscripcionesView: React.FC<InscripcionesViewProps> = ({
  charlas,
  asistentes,
  inscripciones,
  onEnroll,
  onToggleCheckin,
  onRemoveEnrollment
}) => {
  const hoy = new Date().toISOString().slice(0, 10);
  const [mostrarPasadas, setMostrarPasadas] = useState(false);
  const charlasDisponibles = charlas.filter(c => mostrarPasadas || c.fecha >= hoy);

  const [selectedCharlaId, setSelectedCharlaId] = useState<string>(charlas[0]?.id || '');
  const [selectedAsistenteId, setSelectedAsistenteId] = useState<string>('');
  const [searchInscritos, setSearchInscritos] = useState('');
  const [msg, setMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const effectiveCharlaId = charlasDisponibles.some(c => c.id === selectedCharlaId)
    ? selectedCharlaId
    : (charlasDisponibles[0]?.id || selectedCharlaId);

  const selectedCharla = charlas.find(c => c.id === effectiveCharlaId);
  const charlaInscripciones = inscripciones.filter(i => i.charla_id === effectiveCharlaId);

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveCharlaId || !selectedAsistenteId) return;

    const success = onEnroll(effectiveCharlaId, selectedAsistenteId);
    if (success) {
      setMsg({ text: 'Asistente inscrito correctamente en la charla.', type: 'success' });
      setSelectedAsistenteId('');
    } else {
      setMsg({ text: 'El asistente ya está inscrito en esta charla o el aforo está completo.', type: 'error' });
    }
    setTimeout(() => setMsg(null), 4000);
  };

  const filteredInscripciones = charlaInscripciones.filter(ins => {
    const asis = asistentes.find(a => a.id === ins.asistente_id);
    if (!asis) return false;
    return (
      asis.nombre.toLowerCase().includes(searchInscritos.toLowerCase()) ||
      asis.apellidos.toLowerCase().includes(searchInscritos.toLowerCase()) ||
      asis.dni.toLowerCase().includes(searchInscritos.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <CheckSquare className="w-6 h-6 text-blue-600" />
          Control de Inscripciones y Asistencia en Sala (Check-in)
        </h1>
        <p className="text-sm text-slate-500">
          Asigna participantes a cada conferencia y verifica su asistencia física mediante check-in en tiempo real
        </p>
      </div>

      {msg && (
        <div className={`p-4 rounded-xl border text-sm font-medium ${
          msg.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'
        }`}>
          {msg.text}
        </div>
      )}

      {/* Selección de Charla */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <label className="block text-xs font-semibold text-slate-500 uppercase">
            Seleccione la Conferencia o Charla a gestionar (Vigentes: fecha actual en adelante):
          </label>
          <label className="flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer select-none bg-slate-100 px-2.5 py-1 rounded border border-slate-200 hover:bg-slate-200 transition">
            <input
              type="checkbox"
              checked={mostrarPasadas}
              onChange={(e) => setMostrarPasadas(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span>Mostrar también charlas pasadas/vencidas</span>
          </label>
        </div>
        {charlasDisponibles.length > 0 ? (
          <select
            value={effectiveCharlaId}
            onChange={(e) => {
              setSelectedCharlaId(e.target.value);
              setSearchInscritos('');
            }}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg text-base font-medium bg-slate-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            {charlasDisponibles.map((c) => {
              const count = inscripciones.filter(i => i.charla_id === c.id).length;
              const isVencida = c.fecha < hoy;
              return (
                <option key={c.id} value={c.id}>
                  {c.nombre} [{c.lugar}] - {c.fecha} - Aforo: {count}/{c.capacidad} {isVencida ? '(VENCIDA)' : ''}
                </option>
              );
            })}
          </select>
        ) : (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800">
            No hay charlas vigentes (fecha actual en adelante). Activa la opción superior &ldquo;Mostrar también charlas pasadas/vencidas&rdquo; o registra una nueva charla.
          </div>
        )}
      </div>

      {selectedCharla && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Columna Izquierda: Detalles de Charla e Inscripción */}
          <div className="space-y-6">
            <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 shadow-sm space-y-3">
              <span className="inline-block px-2.5 py-0.5 rounded text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                {selectedCharla.categoria}
              </span>
              <h3 className="font-bold text-lg leading-tight">{selectedCharla.nombre}</h3>
              <div className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Ponente: <strong className="text-white">{selectedCharla.ponente}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Lugar: <strong className="text-white">{selectedCharla.lugar}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Fecha: <strong className="text-white">{selectedCharla.fecha}</strong> ({selectedCharla.hora_inicio} - {selectedCharla.hora_fin})</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2 mb-4">
                <UserPlus className="w-5 h-5 text-blue-600" />
                Inscribir Asistente en esta Charla
              </h3>
              <form onSubmit={handleEnrollSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                    Seleccionar Asistente del Directorio
                  </label>
                  <select
                    required
                    value={selectedAsistenteId}
                    onChange={(e) => setSelectedAsistenteId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="">-- Elige un asistente --</option>
                    {asistentes.map((a) => {
                      const yaInscrito = inscripciones.some(
                        (i) => i.charla_id === selectedCharlaId && i.asistente_id === a.id
                      );
                      return (
                        <option key={a.id} value={a.id} disabled={yaInscrito} className={yaInscrito ? 'text-slate-400 bg-slate-100' : ''}>
                          [{a.dni}] {a.apellidos}, {a.nombre} {yaInscrito ? '✓ (Ya inscrito)' : ''}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg shadow-sm transition text-sm flex items-center justify-center gap-2"
                >
                  <UserPlus className="w-4 h-4" />
                  Inscribir Asistente
                </button>
              </form>
            </div>
          </div>

          {/* Columna Derecha: Lista de Asistentes Inscritos & Check-in */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">
                  Listado de Inscritos ({charlaInscripciones.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Haz clic en &ldquo;Check-in&rdquo; para confirmar la presencia del participante en la sala
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchInscritos}
                  onChange={(e) => setSearchInscritos(e.target.value)}
                  placeholder="Buscar inscrito por DNI o nombre..."
                  className="w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100/60 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                    <th className="py-3 px-4">DNI</th>
                    <th className="py-3 px-4">Participante</th>
                    <th className="py-3 px-4 text-center">Estado Asistencia</th>
                    <th className="py-3 px-4 text-right">Acción Check-in</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {filteredInscripciones.length > 0 ? (
                    filteredInscripciones.map((ins) => {
                      const asis = asistentes.find(a => a.id === ins.asistente_id);
                      if (!asis) return null;
                      return (
                        <tr key={ins.id} className="hover:bg-slate-50/80 transition">
                          <td className="py-3 px-4 font-mono font-semibold text-slate-800 text-xs">
                            {asis.dni}
                          </td>
                          <td className="py-3 px-4">
                            <strong className="text-slate-900">{asis.apellidos}, {asis.nombre}</strong>
                            {asis.institucion && (
                              <p className="text-xs text-slate-500">{asis.institucion}</p>
                            )}
                          </td>
                          <td className="py-3 px-4 text-center">
                            {ins.asistio ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                                <CheckCircle className="w-3.5 h-3.5" />
                                PRESENTE
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-200">
                                <Clock className="w-3.5 h-3.5" />
                                PENDIENTE
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right space-x-2">
                            <button
                              onClick={() => onToggleCheckin(ins.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                                ins.asistio
                                  ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                                  : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
                              }`}
                            >
                              {ins.asistio ? 'Anular Check-in' : '✅ Marcar Presente'}
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`¿Desinscribir a ${asis.nombre} de esta charla?`)) {
                                  onRemoveEnrollment(ins.id);
                                }
                              }}
                              title="Eliminar inscripción"
                              className="p-1.5 text-slate-400 hover:text-red-600 transition"
                            >
                              <Trash2 className="w-4 h-4 inline" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={4} className="py-10 text-center text-slate-500">
                        No hay inscritos que coincidan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
