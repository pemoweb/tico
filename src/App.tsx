/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect } from 'react';
import { Charla, Asistente, Inscripcion, TabType } from './types';
import { INITIAL_CHARLAS, INITIAL_ASISTENTES, INITIAL_INSCRIPCIONES } from './data/initialData';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { CharlasView } from './components/CharlasView';
import { AsistentesView } from './components/AsistentesView';
import { InscripcionesView } from './components/InscripcionesView';
import { LiveSearchView } from './components/LiveSearchView';
import { PhpExportView } from './components/PhpExportView';
import { SqlConsoleView } from './components/SqlConsoleView';
import { downloadPHPOfflineZip } from './utils/phpGenerator';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  
  // Modals state
  const [isCharlaModalOpen, setIsCharlaModalOpen] = useState(false);
  const [isAsistenteModalOpen, setIsAsistenteModalOpen] = useState(false);

  // Local Storage Persistent State
  const [charlas, setCharlas] = useState<Charla[]>(() => {
    const saved = localStorage.getItem('gestor_charlas');
    return saved ? JSON.parse(saved) : INITIAL_CHARLAS;
  });

  const [asistentes, setAsistentes] = useState<Asistente[]>(() => {
    const saved = localStorage.getItem('gestor_asistentes');
    return saved ? JSON.parse(saved) : INITIAL_ASISTENTES;
  });

  const [inscripciones, setInscripciones] = useState<Inscripcion[]>(() => {
    const saved = localStorage.getItem('gestor_inscripciones');
    const list: Inscripcion[] = saved ? JSON.parse(saved) : INITIAL_INSCRIPCIONES;
    // Auto-eliminar duplicados existentes al cargar la aplicación
    const seen = new Set<string>();
    return list.filter(i => {
      const key = `${i.charla_id}_${i.asistente_id}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  });

  useEffect(() => {
    localStorage.setItem('gestor_charlas', JSON.stringify(charlas));
  }, [charlas]);

  useEffect(() => {
    localStorage.setItem('gestor_asistentes', JSON.stringify(asistentes));
  }, [asistentes]);

  useEffect(() => {
    // Saneamiento por si se hubieran generado duplicados previamente
    const seen = new Set<string>();
    const cleaned = inscripciones.filter(i => {
      const key = `${i.charla_id}_${i.asistente_id}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    if (cleaned.length !== inscripciones.length) {
      setInscripciones(cleaned);
    }
    localStorage.setItem('gestor_inscripciones', JSON.stringify(cleaned));
  }, [inscripciones]);

  // CRUD Charlas
  const handleAddCharla = (charla: Omit<Charla, 'id'>) => {
    const newCharla: Charla = {
      ...charla,
      id: 'ch-' + Date.now().toString(36)
    };
    setCharlas(prev => [...prev, newCharla]);
  };

  const handleUpdateCharla = (updated: Charla) => {
    setCharlas(prev => prev.map(c => c.id === updated.id ? updated : c));
  };

  const handleDeleteCharla = (id: string) => {
    setCharlas(prev => prev.filter(c => c.id !== id));
    setInscripciones(prev => prev.filter(i => i.charla_id !== id));
  };

  // CRUD Asistentes
  const handleAddAsistente = (asis: Omit<Asistente, 'id' | 'fecha_registro'>): boolean => {
    const exists = asistentes.some(a => a.dni.toLowerCase() === asis.dni.toLowerCase());
    if (exists) return false;

    const newAsistente: Asistente = {
      ...asis,
      id: 'as-' + Date.now().toString(36),
      fecha_registro: new Date().toISOString().slice(0, 16).replace('T', ' ')
    };
    setAsistentes(prev => [...prev, newAsistente]);
    return true;
  };

  const handleUpdateAsistente = (updated: Asistente): boolean => {
    const duplicate = asistentes.some(a => a.dni.toLowerCase() === updated.dni.toLowerCase() && a.id !== updated.id);
    if (duplicate) return false;

    setAsistentes(prev => prev.map(a => a.id === updated.id ? updated : a));
    return true;
  };

  const handleDeleteAsistente = (id: string) => {
    setAsistentes(prev => prev.filter(a => a.id !== id));
    setInscripciones(prev => prev.filter(i => i.asistente_id !== id));
  };

  // Inscripciones / Asistencia
  const handleEnroll = (charlaId: string, asistenteId: string): boolean => {
    const exists = inscripciones.some(i => i.charla_id === charlaId && i.asistente_id === asistenteId);
    if (exists) return false;

    const charla = charlas.find(c => c.id === charlaId);
    const count = inscripciones.filter(i => i.charla_id === charlaId).length;
    if (charla && count >= charla.capacidad) return false;

    const newIns: Inscripcion = {
      id: 'ins-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
      charla_id: charlaId,
      asistente_id: asistenteId,
      asistio: false,
      fecha_inscripcion: new Date().toISOString().slice(0, 16).replace('T', ' ')
    };
    setInscripciones(prev => {
      if (prev.some(i => i.charla_id === charlaId && i.asistente_id === asistenteId)) {
        return prev;
      }
      const currentCount = prev.filter(i => i.charla_id === charlaId).length;
      if (charla && currentCount >= charla.capacidad) {
        return prev;
      }
      return [...prev, newIns];
    });
    return true;
  };

  const handleToggleCheckin = (inscripcionId: string) => {
    setInscripciones(prev => prev.map(i => i.id === inscripcionId ? { ...i, asistio: !i.asistio } : i));
  };

  const handleRemoveEnrollment = (inscripcionId: string) => {
    setInscripciones(prev => prev.filter(i => i.id !== inscripcionId));
  };

  const handleResetData = () => {
    setCharlas(INITIAL_CHARLAS);
    setAsistentes(INITIAL_ASISTENTES);
    setInscripciones(INITIAL_INSCRIPCIONES);
  };

  const handleDownloadZip = () => {
    downloadPHPOfflineZip(charlas, asistentes, inscripciones);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-800">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalCharlas={charlas.length}
        totalAsistentes={asistentes.length}
        onDownloadZip={handleDownloadZip}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {activeTab === 'dashboard' && (
          <Dashboard
            charlas={charlas}
            asistentes={asistentes}
            inscripciones={inscripciones}
            onNavigate={setActiveTab}
            onOpenCreateCharla={() => {
              setActiveTab('charlas');
              setIsCharlaModalOpen(true);
            }}
            onOpenCreateAsistente={() => {
              setActiveTab('asistentes');
              setIsAsistenteModalOpen(true);
            }}
          />
        )}

        {activeTab === 'charlas' && (
          <CharlasView
            charlas={charlas}
            inscripciones={inscripciones}
            onAddCharla={handleAddCharla}
            onUpdateCharla={handleUpdateCharla}
            onDeleteCharla={handleDeleteCharla}
            isModalOpen={isCharlaModalOpen}
            setIsModalOpen={setIsCharlaModalOpen}
          />
        )}

        {activeTab === 'asistentes' && (
          <AsistentesView
            asistentes={asistentes}
            charlas={charlas}
            inscripciones={inscripciones}
            onAddAsistente={handleAddAsistente}
            onUpdateAsistente={handleUpdateAsistente}
            onDeleteAsistente={handleDeleteAsistente}
            isModalOpen={isAsistenteModalOpen}
            setIsModalOpen={setIsAsistenteModalOpen}
          />
        )}

        {activeTab === 'inscripciones' && (
          <InscripcionesView
            charlas={charlas}
            asistentes={asistentes}
            inscripciones={inscripciones}
            onEnroll={handleEnroll}
            onToggleCheckin={handleToggleCheckin}
            onRemoveEnrollment={handleRemoveEnrollment}
          />
        )}

        {activeTab === 'busqueda' && (
          <LiveSearchView
            charlas={charlas}
            asistentes={asistentes}
            inscripciones={inscripciones}
            onNavigateToCharla={() => setActiveTab('charlas')}
            onNavigateToAsistente={() => setActiveTab('asistentes')}
          />
        )}

        {activeTab === 'export_php' && (
          <PhpExportView
            charlas={charlas}
            asistentes={asistentes}
            inscripciones={inscripciones}
          />
        )}

        {activeTab === 'sql_console' && (
          <SqlConsoleView
            charlas={charlas}
            asistentes={asistentes}
            inscripciones={inscripciones}
            onResetData={handleResetData}
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Gestor de Charlas y Asistentes — Arquitectura React + SQLite en Vivo & Generador PHP Offline</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 text-slate-700 font-medium">
              ⚡ Búsqueda Rápida Ligera
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 text-blue-700 font-medium">
              🎨 Estilo Tailwind CSS
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 font-medium">
              🔒 100% Offline Ready
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

