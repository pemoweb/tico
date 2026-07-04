import React from 'react';
import { TabType } from '../types';
import { Calendar, Users, CheckSquare, Search, Download, Database, LayoutDashboard } from 'lucide-react';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  totalCharlas: number;
  totalAsistentes: number;
  onDownloadZip: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  totalCharlas,
  totalAsistentes,
  onDownloadZip
}) => {
  return (
    <header className="bg-slate-900 text-white shadow-md border-b border-slate-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="bg-blue-600 p-2 rounded-lg text-white font-bold flex items-center justify-center shadow-inner">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight flex items-center gap-2">
                Gestor Charlas & Asistentes
                <span className="text-xs bg-blue-500/30 text-blue-300 border border-blue-400/30 px-2 py-0.5 rounded-full font-mono font-normal">
                  Tailwind CSS + PHP PDO
                </span>
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Inicio
            </button>

            <button
              onClick={() => setActiveTab('charlas')}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'charlas'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4" />
              1. Charlas
              <span className="bg-slate-800 text-slate-300 text-xs px-1.5 py-0.5 rounded-full border border-slate-700">
                {totalCharlas}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('asistentes')}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'asistentes'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              2. Asistentes (CRUD)
              <span className="bg-slate-800 text-slate-300 text-xs px-1.5 py-0.5 rounded-full border border-slate-700">
                {totalAsistentes}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('inscripciones')}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'inscripciones'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <CheckSquare className="w-4 h-4" />
              Asistencia
            </button>

            <button
              onClick={() => setActiveTab('busqueda')}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'busqueda'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Search className="w-4 h-4" />
              3. Búsqueda en Vivo
            </button>

            <button
              onClick={() => setActiveTab('sql_console')}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'sql_console'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Database className="w-4 h-4" />
              SQL
            </button>
          </nav>

          {/* Action button */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('export_php')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-sm font-semibold transition-all border shadow-sm ${
                activeTab === 'export_php'
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : 'bg-emerald-700/80 hover:bg-emerald-600 text-white border-emerald-600'
              }`}
            >
              <Download className="w-4 h-4 animate-bounce" />
              4. Paquete PHP Offline
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
