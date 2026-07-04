import { Charla, Inscripcion, Asistente } from '../types';

/**
 * Exporta el listado de charlas a un archivo CSV compatible 100% con Microsoft Excel (incluye BOM UTF-8)
 */
export const exportCharlasToExcel = (charlas: Charla[], inscripciones: Inscripcion[]) => {
  const hoy = new Date().toISOString().slice(0, 10);
  const headers = [
    'ID',
    'Título / Charla',
    'Categoría',
    'Ponente',
    'Lugar / Sala',
    'Fecha',
    'Horario',
    'Capacidad Máxima',
    'Total Inscritos',
    'Ocupación %',
    'Estado'
  ];

  const rows = charlas.map(c => {
    const insCount = inscripciones.filter(i => i.charla_id === c.id).length;
    const ocupacion = Math.round((insCount / c.capacidad) * 100) + '%';
    const estado = c.fecha < hoy ? 'Vencida / Finalizada' : 'Vigente';

    return [
      `"${c.id}"`,
      `"${c.nombre.replace(/"/g, '""')}"`,
      `"${c.categoria}"`,
      `"${c.ponente.replace(/"/g, '""')}"`,
      `"${c.lugar.replace(/"/g, '""')}"`,
      `"${c.fecha}"`,
      `"${c.hora_inicio} - ${c.hora_fin}"`,
      c.capacidad,
      insCount,
      `"${ocupacion}"`,
      `"${estado}"`
    ];
  });

  const csvContent = '\uFEFF' + [headers.join(';'), ...rows.map(r => r.join(';'))].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `Listado_Charlas_${hoy}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Genera una ventana limpia de impresión para exportar a PDF el reporte de charlas
 */
export const printCharlasPDF = (charlas: Charla[], inscripciones: Inscripcion[]) => {
  const hoy = new Date().toISOString().slice(0, 10);
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Por favor, permita las ventanas emergentes (popups) para generar el reporte PDF.');
    return;
  }

  const rowsHtml = charlas.map(c => {
    const insCount = inscripciones.filter(i => i.charla_id === c.id).length;
    const isVencida = c.fecha < hoy;
    const estadoStyle = isVencida 
      ? 'color: #b91c1c; font-weight: bold; background-color: #fef2f2; padding: 2px 8px; rounded: 4px;' 
      : 'color: #047857; font-weight: bold; background-color: #ecfdf5; padding: 2px 8px; rounded: 4px;';
    
    return `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: 600;">${c.nombre}</td>
        <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${c.categoria}</td>
        <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${c.ponente}</td>
        <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${c.lugar}</td>
        <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${c.fecha} <br/><small style="color: #64748b;">(${c.hora_inicio} - ${c.hora_fin})</small></td>
        <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; text-align: center;"><strong>${insCount}</strong> / ${c.capacidad}</td>
        <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; text-align: center;"><span style="${estadoStyle}">${isVencida ? 'Vencida' : 'Vigente'}</span></td>
      </tr>
    `;
  }).join('');

  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Reporte de Charlas - ${hoy}</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 30px; color: #1e293b; }
        h1 { color: #0f172a; margin-bottom: 5px; }
        p.sub { color: #64748b; margin-top: 0; margin-bottom: 25px; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 13px; }
        th { background-color: #f8fafc; color: #475569; text-align: left; padding: 12px 10px; border-bottom: 2px solid #cbd5e1; font-weight: 700; text-transform: uppercase; font-size: 11px; }
        .footer { margin-top: 40px; font-size: 11px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 15px; }
        @media print {
          .no-print { display: none !important; }
        }
        .btn-print {
          background-color: #2563eb; color: white; padding: 10px 18px; border: none; border-radius: 6px; font-weight: 600; cursor: pointer; font-size: 14px; margin-bottom: 20px;
        }
      </style>
    </head>
    <body>
      <div class="no-print">
        <button class="btn-print" onclick="window.print()">🖨️ Imprimir / Guardar como PDF</button>
      </div>
      <h1>Reporte Oficial de Charlas y Conferencias</h1>
      <p class="sub">Fecha de emisión: ${new Date().toLocaleDateString('es-ES', { dateStyle: 'full' })} | Sistema de Gestión Tailwind CSS</p>
      <table>
        <thead>
          <tr>
            <th>Título de la Charla</th>
            <th>Categoría</th>
            <th>Ponente</th>
            <th>Lugar</th>
            <th>Horario</th>
            <th>Inscritos</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
      <div class="footer">
        Generado automáticamente por el Gestor Integral de Charlas & Asistentes — Reporte PDF/Impresión
      </div>
      <script>
        setTimeout(() => { window.print(); }, 500);
      </script>
    </body>
    </html>
  `);
  printWindow.document.close();
};
