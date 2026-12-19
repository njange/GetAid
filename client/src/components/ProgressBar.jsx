export function ProgressBar({ label, pct, name = label }) {
  return (
    <div className="progress">
      <div className="progress-head" aria-hidden="true">
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label={name}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <div className={`progress-fill${pct >= 100 ? " complete" : ""}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
