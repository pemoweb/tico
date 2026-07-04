import React, { useState } from 'react';
import { Charla, Asistente, Inscripcion } from '../types';
import { generateSQLDump } from '../utils/phpGenerator';
import { Database, Play, Download, Copy, CheckCircle, Table, RotateCcw } from 'lucide-react';

interface SqlConsoleViewProps {
  charlas: Charla[];
  asistentes: Asistente[];
  inscripciones: Inscripcion[];
  onResetData: () => void;
}

export const SqlConsoleView: React.FC<SqlConsoleViewProps> = ({
  charlas,
  asistentes,
  inscripciones,
  onResetData
}) => {
  const [activeTab, setActiveTab] = useState<'dump' | 'query'>('dump');
  const [sqlQuery, setSqlQuery] = useState("SELECT c.nombre as Charla, a.nombre as Asistente, a.dni as DNI\nFROM inscripciones i\nJOIN charlas c ON i.charla_id = c.id\nJOIN asistentes a ON i.asistente_id = a.id;");
  const [copied, setCopied] = useState(false);

  const sqlDump = generateSQLDump(charlas, asistentes, inscripciones);

  const handleCopyDump = () => {
    navigator.clipboard.writeText(sqlDump);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadSqlFile = () => {
    const blob = new Blob([sqlDump], { type: 'text/sql;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `base_de_datos_charlas_${new Date().toISOString().slice(0, 10)}.sql`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Simular la consulta SQL sobre los arreglos relacionales
  const executeSimulatedQuery = () => {
    const lower = sqlQuery.toLowerCase();
    if (lower.includes('inscripciones') || lower.includes('join')) {
      return inscripciones.map(i => {
        const c = charlas.find(x => x.id === i.charla_id);
        const a = asistentes.find(x => x.id === i.asistente_id);
        return {
          Charla: c?.nombre || 'Desconocida',
          Asistente: `${a?.apellidos || ''}, ${a?.nombre || ''}`,
          DNI: a?.dni || '',
          Asistio: i.asistio ? 'Sí' : 'No'
        };
      });
    } else if (lower.includes('asistentes')) {
      return asistentes.map(a => ({ DNI: a.dni, Nombre: a.nombre, Apellidos: a.apellidos, Email: a.email }));
    } else {
      return charlas.map(c => ({ ID: c.id, Charla: c.nombre, Ponente: c.ponente, Lugar: c.lugar, Capacidad: c.capacidad }));
    }
  };

  const queryResults = executeSimulatedQuery();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Database className="w-6 h-6 text-blue-600" />
            Consola y Estructura Relacional (SQL / SQLite)
          </h1>
          <p className="text-sm text-slate-500">
            Administración del esquema SQL, consultas relacionales en vivo y exportación del script DDL/DML
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              if (confirm('¿Restablecer los datos iniciales de ejemplo en la aplicación?')) {
                onResetData();
              }
            }}
            className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restaurar Datos Muestra
          </button>
          <button
            onClick={downloadSqlFile}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition"
          >
            <Download className="w-3.5 h-3.5" />
            Descargar .SQL
          </button>
        </div>
      </div>

      {/* Selector de Pestañas SQL */}
      <div className="border-b border-slate-200 flex gap-4">
        <button
          onClick={() => setActiveTab('dump')}
          className={`py-2 px-4 border-b-2 font-medium text-sm transition flex items-center gap-2 ${
            activeTab === 'dump'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Database className="w-4 h-4" />
          Dump SQL Completo (Esquema + Datos)
        </button>
        <button
          onClick={() => setActiveTab('query')}
          className={`py-2 px-4 border-b-2 font-medium text-sm transition flex items-center gap-2 ${
            activeTab === 'query'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Play className="w-4 h-4" />
          Probador de Consultas SQL (Inscripciones JOIN)
        </button>
      </div>

      {activeTab === 'dump' ? (
        <div className="bg-slate-950 rounded-xl overflow-hidden shadow-md border border-slate-800">
          <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>base_de_datos.sql (MySQL / MariaDB / SQLite Compatible)</span>
            <button
              onClick={handleCopyDump}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded flex items-center gap-1.5 transition"
            >
              {copied ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar SQL</span>
                </>
              )}
            </button>
          </div>
          <div className="p-5 font-mono text-xs text-slate-200 overflow-auto max-h-[500px] leading-relaxed whitespace-pre">
            {sqlDump}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div>
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <Table className="w-4 h-4 text-blue-600" />
                Consulta Relacional
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Selecciona una plantilla para previsualizar el JOIN en tiempo real:
              </p>
            </div>
            <textarea
              rows={5}
              value={sqlQuery}
              onChange={(e) => setSqlQuery(e.target.value)}
              className="w-full p-3 font-mono text-xs bg-slate-900 text-slate-100 rounded-lg border border-slate-800 focus:outline-none"
            />
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSqlQuery("SELECT c.nombre as Charla, a.nombre as Asistente, a.dni as DNI\nFROM inscripciones i\nJOIN charlas c ON i.charla_id = c.id\nJOIN asistentes a ON i.asistente_id = a.id;")}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-mono"
              >
                JOIN Charlas + Asistentes
              </button>
              <button
                onClick={() => setSqlQuery("SELECT dni, apellidos, nombre, institucion FROM asistentes;")}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-mono"
              >
                SELECT Asistentes
              </button>
              <button
                onClick={() => setSqlQuery("SELECT nombre, ponente, lugar, capacidad FROM charlas;")}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-mono"
              >
                SELECT Charlas
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-slate-800 text-sm">
                Resultado de la Consulta ({queryResults.length} fila(s))
              </h3>
            </div>
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100/70 border-b border-slate-200 font-semibold text-slate-600 uppercase">
                    {queryResults[0] && Object.keys(queryResults[0]).map((key) => (
                      <th key={key} className="py-2.5 px-3">{key}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {queryResults.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      {Object.values(row).map((val, i) => (
                        <td key={i} className="py-2.5 px-3 text-slate-700">{String(val)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
