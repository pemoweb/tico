import React, { useState } from 'react';
import { Asistente, Inscripcion, Charla } from '../types';
import { Plus, Edit2, Trash2, Search, Mail, Phone, Building, UserCheck, X, AlertCircle } from 'lucide-react';

interface AsistentesViewProps {
  asistentes: Asistente[];
  charlas: Charla[];
  inscripciones: Inscripcion[];
  onAddAsistente: (asistente: Omit<Asistente, 'id' | 'fecha_registro'>) => boolean;
  onUpdateAsistente: (asistente: Asistente) => boolean;
  onDeleteAsistente: (id: string) => void;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
}

export const AsistentesView: React.FC<AsistentesViewProps> = ({
  asistentes,
  charlas,
  inscripciones,
  onAddAsistente,
  onUpdateAsistente,
  onDeleteAsistente,
  isModalOpen,
  setIsModalOpen
}) => {
  const [editingAsistente, setEditingAsistente] = useState<Asistente | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form fields
  const [dni, setDni] = useState('');
  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [institucion, setInstitucion] = useState('');

  const openNewModal = () => {
    setEditingAsistente(null);
    setDni('');
    setNombre('');
    setApellidos('');
    setEmail('');
    setTelefono('');
    setInstitucion('');
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const openEditModal = (a: Asistente) => {
    setEditingAsistente(a);
    setDni(a.dni);
    setNombre(a.nombre);
    setApellidos(a.apellidos);
    setEmail(a.email);
    setTelefono(a.telefono || '');
    setInstitucion(a.institucion || '');
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dni.trim() || !nombre.trim() || !apellidos.trim()) {
      setErrorMsg('Por favor completa el DNI, Nombre y Apellidos.');
      return;
    }

    const cleanDni = dni.trim().toUpperCase();

    if (editingAsistente) {
      const success = onUpdateAsistente({
        ...editingAsistente,
        dni: cleanDni,
        nombre: nombre.trim(),
        apellidos: apellidos.trim(),
        email: email.trim(),
        telefono: telefono.trim(),
        institucion: institucion.trim()
      });
      if (!success) {
        setErrorMsg('El DNI ya se encuentra registrado por otro asistente.');
        return;
      }
    } else {
      const success = onAddAsistente({
        dni: cleanDni,
        nombre: nombre.trim(),
        apellidos: apellidos.trim(),
        email: email.trim(),
        telefono: telefono.trim(),
        institucion: institucion.trim()
      });
      if (!success) {
        setErrorMsg('El DNI ingresado ya está registrado en el sistema.');
        return;
      }
    }

    setIsModalOpen(false);
  };

  const filtered = asistentes.filter(a =>
    a.dni.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.apellidos.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (a.institucion || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">2. Registro y Directorio de Asistentes (CRUD)</h1>
          <p className="text-sm text-slate-500">
            Control de participantes por DNI/Identificación, datos de contacto e historial de asistencia
          </p>
        </div>
        <button
          onClick={openNewModal}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-4 py-2.5 rounded-lg shadow-sm transition flex items-center gap-2 self-start sm:self-auto text-sm"
        >
          <Plus className="w-4 h-4" />
          + Registrar Nuevo Asistente
        </button>
      </div>

      {/* Barra de filtrado */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por DNI, Nombre, Apellidos o Empresa..."
            className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">
          Mostrando <strong className="text-slate-800">{filtered.length}</strong> de {asistentes.length} asistente(s)
        </div>
      </div>

      {/* Tabla estilo Tailwind CSS */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                <th className="py-3 px-4">DNI / Identificador</th>
                <th className="py-3 px-4">Apellidos y Nombre</th>
                <th className="py-3 px-4">Contacto</th>
                <th className="py-3 px-4">Institución / Empresa</th>
                <th className="py-3 px-4 text-center">Charlas Inscritas</th>
                <th className="py-3 px-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {filtered.length > 0 ? (
                filtered.map((a) => {
                  const misInscripciones = inscripciones.filter(i => i.asistente_id === a.id);
                  const checkins = misInscripciones.filter(i => i.asistio).length;
                  return (
                    <tr key={a.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3.5 px-4 font-mono font-semibold text-slate-900">
                        <span className="bg-slate-100 border border-slate-300 px-2 py-1 rounded text-xs">
                          {a.dni}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-900">
                        {a.apellidos}, {a.nombre}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 text-xs space-y-1">
                        {a.email && (
                          <div className="flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            <span>{a.email}</span>
                          </div>
                        )}
                        {a.telefono && (
                          <div className="flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-slate-400" />
                            <span>{a.telefono}</span>
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        {a.institucion ? (
                          <span className="flex items-center gap-1 text-xs">
                            <Building className="w-3.5 h-3.5 text-slate-400" />
                            {a.institucion}
                          </span>
                        ) : (
                          <span className="text-slate-400 italic text-xs">Particular</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                          <UserCheck className="w-3.5 h-3.5" />
                          {misInscripciones.length} charla(s) ({checkins} presentes)
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        <button
                          onClick={() => openEditModal(a)}
                          className="text-slate-600 hover:text-emerald-600 font-medium p-1 rounded hover:bg-emerald-50 transition"
                          title="Editar asistente"
                        >
                          <Edit2 className="w-4 h-4 inline" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`¿Eliminar al asistente "${a.nombre} ${a.apellidos}" (${a.dni})?`)) {
                              onDeleteAsistente(a.id);
                            }
                          }}
                          className="text-slate-600 hover:text-red-600 font-medium p-1 rounded hover:bg-red-50 transition"
                          title="Eliminar asistente"
                        >
                          <Trash2 className="w-4 h-4 inline" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-500">
                    No se encontró ningún asistente registrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal CRUD Asistentes */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full overflow-hidden border border-slate-200">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-lg">
                {editingAsistente ? 'Editar Datos del Asistente' : 'Registrar Nuevo Asistente'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs flex items-center gap-2 font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">DNI / Pasaporte / Cédula *</label>
                <input
                  type="text"
                  required
                  value={dni}
                  onChange={(e) => setDni(e.target.value)}
                  placeholder="Ej: 12345678Z"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none font-mono uppercase"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Nombre *</label>
                  <input
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej: Laura"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Apellidos *</label>
                  <input
                    type="text"
                    required
                    value={apellidos}
                    onChange={(e) => setApellidos(e.target.value)}
                    placeholder="Ej: Gómez Martínez"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Correo Electrónico</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="correo@ejemplo.com"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Teléfono</label>
                  <input
                    type="tel"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    placeholder="+34 600 000 000"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Institución, Empresa o Universidad</label>
                <input
                  type="text"
                  value={institucion}
                  onChange={(e) => setInstitucion(e.target.value)}
                  placeholder="Ej: Universidad Autónoma de Madrid"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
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
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg shadow-sm transition"
                >
                  {editingAsistente ? 'Actualizar Asistente' : '+ Guardar Registro'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
