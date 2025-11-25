// src/components/ui/StatusBadge.jsx

function StatusBadge({ variant = "neutral", children }) {
  return <span className={`badge badge--${variant}`}>{children}</span>;
}

export default StatusBadge;
