import React, { useState } from 'react';
import { Charla, Asistente, Inscripcion } from '../types';
import { Search, Calendar, Users, MapPin, Clock, Mail, Building, Tag, CheckCircle } from 'lucide-react';

interface LiveSearchViewProps {
  charlas: Charla[];
  asistentes: Asistente[];
  inscripciones: Inscripcion[];
  onNavigateToCharla: (charlaId: string) => void;
  onNavigateToAsistente: () => void;
}

export const LiveSearchView: React.FC<LiveSearchViewProps> = ({
  charlas,
  asistentes,
  inscripciones,
  onNavigateToCharla,
  onNavigateToAsistente
}) => {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'charlas' | 'asistentes'>('all');

  const q = query.toLowerCase().trim();

  // Filtrado ultra rápido (JS Ligero en vivo)
  const matchingCharlas = q
    ? charlas.filter(c =>
        c.nombre.toLowerCase().includes(q) ||
        c.ponente.toLowerCase().includes(q) ||
        c.lugar.toLowerCase().includes(q) ||
        c.categoria.toLowerCase().includes(q) ||
        c.fecha.includes(q)
      )
    : charlas;

  const matchingAsistentes = q
    ? asistentes.filter(a =>
        a.dni.toLowerCase().includes(q) ||
        a.nombre.toLowerCase().includes(q) ||
        a.apellidos.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        (a.institucion || '').toLowerCase().includes(q)
      )
    : asistentes;

  // Highlight helper
  const highlightText = (text: string) => {
    if (!q || !text) return text;
    const parts = text.split(new RegExp(`(${q})`, 'gi'));
    return parts.map((part, index) =>
      part.toLowerCase() === q ? (
        <span key={index} className="bg-yellow-200 text-slate-900 font-bold px-0.5 rounded">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 text-white rounded-xl p-6 shadow-md border border-slate-800">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Search className="w-6 h-6 text-blue-400" />
          3. Búsqueda Instantánea en Vivo (Ligero & Sin Retraso)
        </h1>
        <p className="text-slate-300 text-sm mt-1">
          Algoritmo de búsqueda optimizado para localizar conferencias, ponentes, aulas y participantes por DNI al instante.
        </p>

        {/* Input de búsqueda grande estilo Tailwind CSS */}
        <div className="mt-5 relative max-w-2xl">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Escribe DNI (ej: 12345678Z), nombre, charla o sala..."
            className="w-full pl-12 pr-10 py-3.5 bg-white text-slate-900 rounded-xl text-base font-medium shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 bg-slate-100 p-1 rounded-full text-xs"
            >
              ✕
            </button>
          )}
        </div>

        {/* Filtro de Pestañas */}
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              filterType === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Todos ({matchingCharlas.length + matchingAsistentes.length})
          </button>
          <button
            onClick={() => setFilterType('charlas')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
              filterType === 'charlas'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            Charlas ({matchingCharlas.length})
          </button>
          <button
            onClick={() => setFilterType('asistentes')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
              filterType === 'asistentes'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Participantes ({matchingAsistentes.length})
          </button>
        </div>
      </div>

      {/* Resultados de Charlas */}
      {(filterType === 'all' || filterType === 'charlas') && (
        <div className="space-y-3">
          <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-600" />
            Resultados en Charlas ({matchingCharlas.length})
          </h2>
          {matchingCharlas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {matchingCharlas.map(c => {
                const ins = inscripciones.filter(i => i.charla_id === c.id);
                return (
                  <div
                    key={c.id}
                    onClick={() => onNavigateToCharla(c.id)}
                    className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-blue-500 cursor-pointer transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-1">
                          <Tag className="w-3 h-3" />
                          {highlightText(c.categoria)}
                        </span>
                        <span className="text-xs text-slate-500 font-mono">
                          {c.fecha}
                        </span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-base mt-1">
                        {highlightText(c.nombre)}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2 italic">
                        {highlightText(c.descripcion)}
                      </p>
                    </div>

                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {highlightText(c.lugar)}
                      </span>
                      <span className="font-medium text-emerald-700">
                        Aforo: {ins.length}/{c.capacidad}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-center text-sm text-slate-500">
              No se encontraron conferencias con esos términos.
            </div>
          )}
        </div>
      )}

      {/* Resultados de Asistentes */}
      {(filterType === 'all' || filterType === 'asistentes') && (
        <div className="space-y-3 pt-4">
          <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-600" />
            Resultados en Asistentes ({matchingAsistentes.length})
          </h2>
          {matchingAsistentes.length > 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                    <th className="py-3 px-4">DNI</th>
                    <th className="py-3 px-4">Apellidos y Nombre</th>
                    <th className="py-3 px-4">Email / Teléfono</th>
                    <th className="py-3 px-4">Institución</th>
                    <th className="py-3 px-4 text-right">Inscripciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {matchingAsistentes.map(a => {
                    const susIns = inscripciones.filter(i => i.asistente_id === a.id);
                    const presentes = susIns.filter(i => i.asistio).length;
                    return (
                      <tr key={a.id} onClick={onNavigateToAsistente} className="hover:bg-slate-50 cursor-pointer transition">
                        <td className="py-3 px-4 font-mono font-bold text-slate-800">
                          <span className="bg-slate-100 border px-2 py-0.5 rounded text-xs">
                            {highlightText(a.dni)}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-900">
                          {highlightText(`${a.apellidos}, ${a.nombre}`)}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600 space-y-0.5">
                          {a.email && (
                            <div className="flex items-center gap-1">
                              <Mail className="w-3 h-3 text-slate-400" />
                              {highlightText(a.email)}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600">
                          {a.institucion ? (
                            <span className="flex items-center gap-1">
                              <Building className="w-3 h-3 text-slate-400" />
                              {highlightText(a.institucion)}
                            </span>
                          ) : (
                            <span className="text-slate-400 italic">N/A</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                            <CheckCircle className="w-3.5 h-3.5" />
                            {susIns.length} charla(s) ({presentes} presentes)
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-center text-sm text-slate-500">
              No se encontraron asistentes con ese DNI o nombre.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
