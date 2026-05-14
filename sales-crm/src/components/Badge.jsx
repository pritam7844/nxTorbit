import { STATUS_BADGE_MAP, DEFAULT_BADGE } from '../constants/options';

export default function Badge({ label, statusMap }) {
  const map = statusMap ?? STATUS_BADGE_MAP;
  const c   = map[label] ?? DEFAULT_BADGE;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${c.bg} ${c.text} ${c.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`} />
      {label}
    </span>
  );
}
