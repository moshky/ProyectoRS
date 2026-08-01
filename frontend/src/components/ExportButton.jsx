// frontend/src/components/ExportButton.jsx
import { useState } from 'react';
import { FileSpreadsheet, Download, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

const STATUS_STYLES = {
  warning: 'text-temp',
  success: 'text-online',
  error: 'text-offline',
};

export default function ExportButton() {
  const [fecha, setFecha] = useState('');
  const [status, setStatus] = useState(null); // 'loading' | 'success' | 'error' | 'warning' | null
  const [mensaje, setMensaje] = useState('');

  const handleDownload = async () => {
    if (!fecha) {
      setStatus('warning');
      setMensaje('Selecciona una fecha para continuar.');
      return;
    }

    setStatus('loading');
    setMensaje('Generando archivo...');

    try {
      // Usamos la ruta exacta que definimos en el backend modular
      const response = await fetch(`http://localhost:3001/api/measurements/export/excel?fecha=${fecha}`);

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `reporte_domotico_${fecha}.xlsx`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setStatus('success');
        setMensaje('Descarga exitosa.');
      } else {
        setStatus('error');
        setMensaje('No hay datos para esa fecha.');
      }
    } catch {
      setStatus('error');
      setMensaje('Error de conexión con el servidor.');
    }
  };

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 shadow-lg shadow-black/20 sm:p-6">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-action/10 text-action">
          <FileSpreadsheet size={17} strokeWidth={2.25} />
        </span>
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
          Exportar reporte histórico
        </h2>
      </div>

      <div className="flex flex-col items-end gap-3 sm:flex-row">
        <div className="w-full flex-1">
          <label htmlFor="export-date" className="mb-1.5 block text-sm text-ink-soft">
            Día a consultar
          </label>
          <input
            id="export-date"
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            className="w-full rounded-lg border border-line-strong bg-surface-hover px-3 py-2 font-mono text-sm text-ink outline-none transition-colors focus:border-action focus:ring-2 focus:ring-action/30"
          />
        </div>
        <button
          onClick={handleDownload}
          disabled={status === 'loading'}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-action px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-action/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === 'loading' ? (
            <Loader2 size={16} strokeWidth={2.5} className="animate-spin" />
          ) : (
            <Download size={16} strokeWidth={2.5} />
          )}
          Descargar Excel
        </button>
      </div>

      {mensaje && (
        <p className={`mt-3 flex items-center gap-1.5 text-sm font-medium ${STATUS_STYLES[status] ?? 'text-ink-soft'}`}>
          {status === 'success' && <CheckCircle2 size={15} strokeWidth={2.5} />}
          {(status === 'error' || status === 'warning') && <AlertCircle size={15} strokeWidth={2.5} />}
          {mensaje}
        </p>
      )}
    </div>
  );
}
