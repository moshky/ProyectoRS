// frontend/src/App.jsx
import { Cpu, Clock, Thermometer, Droplets, Loader2, WifiOff, RadioTower } from 'lucide-react';
import Gauge from './components/Gauge';
import ConnectionStatus from './components/ConnectionStatus';
import ExportButton from './components/ExportButton';
import SensorChart from './components/SensorChart';
import MeasurementCard from './components/MeasurementCard';
import { useSensorData } from './hooks/useSensorData';
import { useConnectionStatus } from './hooks/useConnectionStatus';

const OFFSET_ECUADOR_MS = 5 * 60 * 60 * 1000;

function formatearFecha(fechaString) {
  if (!fechaString) return null;
  const fechaLocal = new Date(new Date(fechaString).getTime() - OFFSET_ECUADOR_MS);
  return fechaLocal.toLocaleString('es-EC', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-surface px-6 py-20 text-center">
      <Loader2 size={26} strokeWidth={2.25} className="animate-spin text-action" />
      <p className="text-sm text-ink-soft">Conectando con el panel de sensores...</p>
    </div>
  );
}

function EmptyState({ isConnected }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-surface px-6 py-20 text-center">
      <span className="relative flex h-12 w-12 items-center justify-center">
        {isConnected && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-action/20" />}
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-action/10 text-action">
          <RadioTower size={22} strokeWidth={2} />
        </span>
      </span>
      <p className="text-sm font-medium text-ink">Esperando la primera medición del sensor...</p>
      <p className="max-w-sm text-xs text-ink-faint">
        Verifica que el Arduino esté conectado y enviando datos por el puerto serial. El panel se actualizará
        automáticamente en cuanto llegue el primer registro.
      </p>
    </div>
  );
}

function App() {
  const { data: sensorData, historial, loading } = useSensorData();
  const isConnected = useConnectionStatus();

  const tieneRegistros = Boolean(sensorData.created_at);
  const ultimaActualizacion = formatearFecha(sensorData.created_at);

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-action">
              <Cpu size={22} strokeWidth={2} />
            </span>
            <div>
              <h1 className="text-lg font-semibold text-ink sm:text-xl">Panel Domótico</h1>
              <p className="text-xs text-ink-faint">Monitoreo ambiental · DHT11 + Arduino Uno</p>
            </div>
          </div>
          <ConnectionStatus isConnected={isConnected} />
        </header>

        {!isConnected && (
          <div className="flex items-start gap-3 rounded-xl border border-offline/30 bg-offline/10 px-4 py-3 text-sm text-offline">
            <WifiOff size={18} strokeWidth={2.25} className="mt-0.5 shrink-0" />
            <p>
              No se pudo conectar con el backend. Verifica que el servidor esté corriendo en{' '}
              <code className="font-mono text-xs">localhost:3001</code>. Los datos que ves abajo podrían estar
              desactualizados.
            </p>
          </div>
        )}

        {tieneRegistros && (
          <div className="flex flex-wrap items-center gap-2.5">
            <MeasurementCard icon={Clock} label="Última medición" value={ultimaActualizacion} />
          </div>
        )}

        {loading ? (
          <LoadingState />
        ) : !tieneRegistros ? (
          <EmptyState isConnected={isConnected} />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Gauge
                value={sensorData.temperature}
                min={0}
                max={50}
                label="Temperatura"
                unit="°C"
                marks={[0, 10, 20, 30, 40, 50]}
                accent="temp"
                icon={Thermometer}
              />
              <Gauge
                value={sensorData.humidity}
                min={0}
                max={100}
                label="Humedad"
                unit="%"
                marks={[0, 20, 40, 60, 80, 100]}
                accent="humidity"
                icon={Droplets}
              />
            </div>

            <SensorChart historial={historial} />
            <ExportButton />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
