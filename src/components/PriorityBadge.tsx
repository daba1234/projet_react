
import type { Priority } from '../api/types';

interface PriorityBadgeProps {
  priority: Priority;
}

const STYLES: Record<Priority, { label: string; className: string }> = {
  LOW: { label: 'Basse', className: 'priority-low' },
  MEDIUM: { label: 'Moyenne', className: 'priority-medium' },
  HIGH: { label: 'Haute', className: 'priority-high' },
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const { label, className } = STYLES[priority];
  return (
    <span className={`priority-badge ${className}`}>
      {label}
    </span>
  );
}