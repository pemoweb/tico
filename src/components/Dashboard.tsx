import React, { useState } from 'react';
import { Charla, Asistente, Inscripcion } from '../types';
import { Calendar, Users, CheckCircle, Search, ArrowRight, Plus, MapPin, Clock, Award } from 'lucide-react';

interface DashboardProps {
  charlas: Charla[];
  asistentes: Asistente[];
  inscripciones: Inscripcion[];
  onNavigate: (tab: any) => void;
  onOpenCreateCharla: () => void;
  onOpenCreateAsistente: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  charlas,
  asistentes,
  inscripciones,
  onNavigate,
  onOpenCreateCharla,
  onOpenCreateAsistente
}) => {
  const [quickQuery, setQuickQuery] = useState('');
  const [searchTab, setSearchTab] = useState<'charlas' | 'asistentes'>('charlas');

  const totalCapacidad = charlas.reduce((acc, c) => acc + c.capacidad, 0);
  const totalCheckins = inscripciones.filter(i => i.asistio).length;
  const tasaOcupacion = totalCapacidad > 0 ? Math.round((inscripciones.length / totalCapacidad) * 100) : 0;

  // Filtrado rápido en vivo del dashboard
  const filteredCharlas = quickQuery.trim()
    ? charlas.filter(c => 
        c.nombre.toLowerCase().includes(quickQuery.toLowerCase()) ||
        c.ponente.toLowerCase().includes(quickQuery.toLowerCase()) ||
        c.lugar.toLowerCase().includes(quickQuery.toLowerCase())
      )
    : charlas.slice(0, 4);

  const filteredAsistentes = quickQuery.trim()
    ? asistentes.filter(a =>
        a.nombre.toLowerCase().includes(quickQuery.toLowerCase()) ||
        a.apellidos.toLowerCase().includes(quickQuery.toLowerCase()) ||
        a.dni.toLowerCase().includes(quickQuery.toLowerCase()) ||
        a.email.toLowerCase().includes(quickQuery.toLowerCase())
      )
    : asistentes.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Banner Superior Tailwind CSS */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-xl p-6 text-white shadow-lg border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-medium border border-blue-500/30 mb-2">
              <Award className="w-3.5 h-3.5" />
              Arquitectura Autoalojada Tailwind CSS + PHP PDO + SQLite
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Gestor Integral de Charlas y Asistentes</h1>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Sistema completo para el registro de conferencias, control de aforo y asistencia en vivo. Genera además un paquete <strong>100% PHP offline</strong> listo para ejecutar sin internet.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={onOpenCreateCharla}
              className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-4 py-2.5 rounded-lg shadow-sm transition flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              Nueva Charla
            </button>
            <button
              onClick={onOpenCreateAsistente}
              className="bg-slate-800 hover:bg-slate-700 text-white font-medium px-4 py-2.5 rounded-lg shadow-sm transition flex items-center gap-2 text-sm border border-slate-700"
            >
              <Plus className="w-4 h-4" />
              Registrar Asistente
            </button>
          </div>
        </div>
      </div>

      {/* Tarjetas de Estadísticas (Estilo Tailwind CSS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Charlas Programadas</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{charlas.length}</p>
            <p className="text-xs text-blue-600 mt-1 font-medium flex items-center gap-1 cursor-pointer" onClick={() => onNavigate('charlas')}>
              Ver listado <ArrowRight className="w-3 h-3" />
            </p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Asistentes Registrados</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{asistentes.length}</p>
            <p className="text-xs text-emerald-600 mt-1 font-medium flex items-center gap-1 cursor-pointer" onClick={() => onNavigate('asistentes')}>
              Gestionar CRUD <ArrowRight className="w-3 h-3" />
            </p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Inscripciones</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{inscripciones.length}</p>
            <p className="text-xs text-slate-500 mt-1">
              Check-ins: <strong className="text-emerald-600 font-semibold">{totalCheckins}</strong> verificados
            </p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Ocupación Global</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{tasaOcupacion}%</p>
            <div className="w-24 bg-slate-100 rounded-full h-2 mt-2 overflow-hidden">
              <div
                className={`h-full rounded-full ${tasaOcupacion > 80 ? 'bg-amber-500' : 'bg-blue-600'}`}
                style={{ width: `${Math.min(tasaOcupacion, 100)}%` }}
              ></div>
            </div>
          </div>
          <div className="w-12 h-12 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-sm">
            {inscripciones.length}/{totalCapacidad}
          </div>
        </div>
      </div>

      {/* Búsqueda Rápida en Vivo */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Search className="w-4 h-4 text-blue-600" />
              Búsqueda Rápida en Vivo
            </h3>
            <p className="text-xs text-slate-500">
              Filtra instantáneamente por Charlas (título, ponente, sala) o por Asistente (DNI, nombre, email)
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex rounded-lg bg-slate-100 p-1 border border-slate-200">
              <button
                onClick={() => setSearchTab('charlas')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                  searchTab === 'charlas'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Charlas ({quickQuery ? filteredCharlas.length : charlas.length})
              </button>
              <button
                onClick={() => setSearchTab('asistentes')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition flex items-center gap-1 ${
                  searchTab === 'asistentes'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Asistentes ({quickQuery ? filteredAsistentes.length : asistentes.length})
              </button>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder={searchTab === 'charlas' ? "Buscar charla o ponente..." : "Buscar asistente por DNI o nombre..."}
                className="w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              {quickQuery && (
                <button
                  onClick={() => setQuickQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          {searchTab === 'charlas' ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-y border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                  <th className="py-3 px-4">Charla</th>
                  <th className="py-3 px-4">Ponente</th>
                  <th className="py-3 px-4">Lugar</th>
                  <th className="py-3 px-4">Fecha & Hora</th>
                  <th className="py-3 px-4 text-center">Inscritos</th>
                  <th className="py-3 px-4 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredCharlas.length > 0 ? (
                  filteredCharlas.map((c) => {
                    const insCount = inscripciones.filter(i => i.charla_id === c.id).length;
                    const isFull = insCount >= c.capacidad;
                    return (
                      <tr key={c.id} className="hover:bg-slate-50/80 transition">
                        <td className="py-3 px-4 font-medium text-slate-900">
                          {c.nombre}
                          <span className="ml-2 inline-block px-2 py-0.5 text-[11px] font-medium bg-blue-50 text-blue-700 rounded-full border border-blue-200">
                            {c.categoria}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-600">{c.ponente}</td>
                        <td className="py-3 px-4 text-slate-600 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {c.lugar}
                        </td>
                        <td className="py-3 px-4 text-slate-600">
                          <div className="flex items-center gap-1.5 font-mono text-xs">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            <span>{c.fecha}</span>
                            <span className="text-slate-400">({c.hora_inicio}-{c.hora_fin})</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            isFull ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {insCount} / {c.capacidad}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => onNavigate('inscripciones')}
                            className="text-xs font-medium text-blue-600 hover:text-blue-800 hover:underline"
                          >
                            Gestionar aforo →
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-500">
                      No se encontraron charlas que coincidan con &ldquo;{quickQuery}&rdquo;
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-y border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                  <th className="py-3 px-4">DNI</th>
                  <th className="py-3 px-4">Apellidos y Nombre</th>
                  <th className="py-3 px-4">Correo Electrónico</th>
                  <th className="py-3 px-4 text-center">Charlas Inscritas</th>
                  <th className="py-3 px-4 text-center">Check-in Realizados</th>
                  <th className="py-3 px-4 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredAsistentes.length > 0 ? (
                  filteredAsistentes.map((a) => {
                    const asisIns = inscripciones.filter(i => i.asistente_id === a.id);
                    const asisCheckins = asisIns.filter(i => i.asistio).length;
                    return (
                      <tr key={a.id} className="hover:bg-slate-50/80 transition">
                        <td className="py-3 px-4 font-mono font-medium text-slate-900">{a.dni}</td>
                        <td className="py-3 px-4 font-semibold text-slate-900">
                          {a.apellidos}, <span className="font-normal">{a.nombre}</span>
                        </td>
                        <td className="py-3 px-4 text-slate-600">{a.email}</td>
                        <td className="py-3 px-4 text-center">
                          <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full font-semibold text-xs border border-blue-200">
                            {asisIns.length} charla(s)
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            asisCheckins > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {asisCheckins} / {asisIns.length}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => onNavigate('asistentes')}
                            className="text-xs font-medium text-emerald-600 hover:text-emerald-800 hover:underline"
                          >
                            Ver en CRUD →
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-500">
                      No se encontraron asistentes que coincidan con &ldquo;{quickQuery}&rdquo;
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
