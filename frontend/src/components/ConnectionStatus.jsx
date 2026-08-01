import { Wifi, WifiOff } from 'lucide-react';

export default function ConnectionStatus({ isConnected }) {
  return (
    <div
      className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide ${
        isConnected
          ? 'border-online/30 bg-online/10 text-online'
          : 'border-offline/30 bg-offline/10 text-offline'
      }`}
    >
      <span className="relative flex h-2 w-2">
        {isConnected && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-online opacity-75" />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${isConnected ? 'bg-online' : 'bg-offline'}`} />
      </span>
      {isConnected ? <Wifi size={14} strokeWidth={2.5} /> : <WifiOff size={14} strokeWidth={2.5} />}
      <span>{isConnected ? 'Backend conectado' : 'Backend desconectado'}</span>
    </div>
  );
}
