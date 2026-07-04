import React, { useState } from 'react';
import { Charla, Asistente, Inscripcion } from '../types';
import { generatePHPFiles, generateSQLDump, downloadPHPOfflineZip } from '../utils/phpGenerator';
import { Download, FileCode, CheckCircle, Server, ShieldCheck, Eye, Copy, HardDrive, WifiOff } from 'lucide-react';

interface PhpExportViewProps {
  charlas: Charla[];
  asistentes: Asistente[];
  inscripciones: Inscripcion[];
}

export const PhpExportView: React.FC<PhpExportViewProps> = ({
  charlas,
  asistentes,
  inscripciones
}) => {
  const [selectedFile, setSelectedFile] = useState<string>('conexion.php');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const phpFiles = generatePHPFiles(charlas, asistentes, inscripciones);
  const sqlDump = generateSQLDump(charlas, asistentes, inscripciones);

  const allFiles: Record<string, string> = {
    ...phpFiles,
    'base_de_datos.sql': sqlDump
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(allFiles[selectedFile] || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    setDownloading(true);
    await downloadPHPOfflineZip(charlas, asistentes, inscripciones);
    setTimeout(() => setDownloading(false), 1000);
  };

  return (
    <div className="space-y-6">
      {/* Banner Principal de Exportación */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-xl p-6 shadow-lg border border-emerald-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              <WifiOff className="w-3.5 h-3.5" />
              PAQUETE 100% AUTOALOJADO SIN INTERNET (OFFLINE READY)
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
              4. Exportador de Proyecto PHP Puro + PDO/MySQL + Tailwind CSS
            </h1>
            <p className="text-emerald-100 text-sm leading-relaxed">
              Descarga un archivo <strong>.ZIP completo</strong> preparado para servidores locales como XAMPP, WAMP o LAMP sin acceso a internet. Todos los estilos de <strong>Tailwind CSS</strong> y el script de <strong>búsqueda en vivo</strong> en JS ligero están incluidos dentro del paquete.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-4 rounded-xl shadow-lg transition flex items-center justify-center gap-3 text-base border border-emerald-400 cursor-pointer hover:scale-105"
            >
              <Download className={`w-5 h-5 ${downloading ? 'animate-bounce' : ''}`} />
              {downloading ? 'Generando ZIP...' : 'Descargar Paquete ZIP Offline'}
            </button>
          </div>
        </div>
      </div>

      {/* Características del Paquete */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <Server className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900">PHP Puro + Consultas PDO</h3>
          <p className="text-xs text-slate-600">
            Conexión segura con sentencias preparadas contra inyección SQL. Crea la base de datos de forma automática.
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900">Tailwind CSS Autoalojado</h3>
          <p className="text-xs text-slate-600">
            Los estilos e iconos están incrustados en <code>assets/css/tailwind.min.css</code> sin depender de CDN externos (y compatible con CDN).
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
            <HardDrive className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900">JS Ligero para Búsqueda</h3>
          <p className="text-xs text-slate-600">
            Algoritmo Vanilla JS en <code>assets/js/live-search.js</code> para filtrar tablas instantáneamente en computadoras sin internet.
          </p>
        </div>
      </div>

      {/* Visor de código generado en tiempo real */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col lg:flex-row min-h-[500px]">
        {/* Barra lateral de archivos */}
        <div className="w-full lg:w-72 bg-slate-900 text-slate-300 border-r border-slate-800 p-4 shrink-0 flex flex-col">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <FileCode className="w-4 h-4 text-blue-400" />
            Archivos Generados
          </h3>
          <div className="space-y-1 overflow-y-auto flex-1">
            {Object.keys(allFiles).map((file) => (
              <button
                key={file}
                onClick={() => setSelectedFile(file)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono transition flex items-center justify-between ${
                  selectedFile === file
                    ? 'bg-blue-600 text-white font-bold shadow-sm'
                    : 'hover:bg-slate-800 text-slate-300'
                }`}
              >
                <span className="truncate">{file}</span>
                <Eye className="w-3.5 h-3.5 opacity-60" />
              </button>
            ))}
          </div>
        </div>

        {/* Contenedor principal de código */}
        <div className="flex-1 flex flex-col bg-slate-950 text-slate-100 overflow-hidden">
          <div className="px-5 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
              <span className="ml-2 font-mono text-xs text-blue-400 font-bold">{selectedFile}</span>
            </div>
            <button
              onClick={handleCopy}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded text-xs flex items-center gap-1.5 border border-slate-700 transition"
            >
              {copied ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">¡Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar Código</span>
                </>
              )}
            </button>
          </div>

          <div className="p-5 overflow-auto flex-1 font-mono text-xs leading-relaxed max-h-[550px]">
            <pre className="text-slate-200 whitespace-pre">
              {allFiles[selectedFile]}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
