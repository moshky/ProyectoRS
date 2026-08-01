export default function MeasurementCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5">
      {Icon ? <Icon size={14} strokeWidth={2.25} className="shrink-0 text-ink-faint" /> : null}
      <span className="text-xs text-ink-faint">{label}</span>
      <span className="font-mono text-xs font-medium text-ink-soft">{value}</span>
    </div>
  );
}
