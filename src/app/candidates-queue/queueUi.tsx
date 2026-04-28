import type { ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import type { CandidateQueueItem } from '../types';

export type SortField =
  | 'candidateName'
  | 'daysInQueue'
  | 'riskLevel'
  | 'priority'
  | 'submittedDate'
  | 'status'
  | 'employer'
  | 'aiSuggestedOutcome';
export type SortDirection = 'asc' | 'desc';

export const SORT_FIELDS: ReadonlyArray<SortField> = [
  'candidateName',
  'daysInQueue',
  'riskLevel',
  'priority',
  'submittedDate',
  'status',
  'employer',
  'aiSuggestedOutcome',
];

export function isSortField(value: string): value is SortField {
  return (SORT_FIELDS as readonly string[]).includes(value);
}

export function StatCard({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: number;
  icon: ReactNode;
  color: string;
}) {
  return (
    <div
      className="bg-card p-4"
      style={{
        borderRadius: 'var(--radius-card)',
        boxShadow: 'var(--elevation-sm)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <span
          style={{
            fontFamily: 'var(--font-family-roboto)',
            fontSize: 'var(--text-label)',
            color: 'var(--muted-foreground)',
          }}
        >
          {label}
        </span>
        <div style={{ color }}>{icon}</div>
      </div>
      <div
        style={{
          fontFamily: 'var(--font-family-roboto)',
          fontSize: 'var(--text-h2)',
          fontWeight: 'var(--font-weight-bold)',
          color: 'var(--foreground)',
        }}
      >
        {value}
      </div>
    </div>
  );
}

export function TableHeader({
  label,
  sortable,
  field,
  currentSort,
  direction,
  onSort,
}: {
  label: string;
  sortable?: boolean;
  field?: SortField;
  currentSort?: SortField;
  direction?: SortDirection;
  onSort?: (field: SortField) => void;
}) {
  const isActive = sortable && field === currentSort;
  const SortIcon = isActive ? (direction === 'asc' ? ArrowUp : ArrowDown) : ArrowUpDown;

  return (
    <th className="px-4 py-3 text-left">
      {sortable && field ? (
        <button
          onClick={() => onSort?.(field)}
          aria-sort={isActive ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'}
          className="flex items-center gap-1 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded"
        >
          <span
            style={{
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--text-label)',
              fontWeight: 'var(--font-weight-medium)',
              color: isActive ? 'var(--primary)' : 'var(--foreground)',
            }}
          >
            {label}
          </span>
          <SortIcon className={`w-3 h-3 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
        </button>
      ) : (
        <span
          style={{
            fontFamily: 'var(--font-family-roboto)',
            fontSize: 'var(--text-label)',
            fontWeight: 'var(--font-weight-medium)',
            color: 'var(--foreground)',
          }}
        >
          {label}
        </span>
      )}
    </th>
  );
}

export function RiskBadge({ level }: { level: CandidateQueueItem['riskLevel'] }) {
  const colors =
    level === 'High'
      ? { bg: 'rgba(181, 9, 81, 0.1)', text: 'var(--chart-4)' }
      : level === 'Moderate'
        ? { bg: 'rgba(194, 81, 15, 0.1)', text: 'var(--chart-3)' }
        : { bg: 'rgba(39, 117, 87, 0.1)', text: 'var(--chart-2)' };

  return (
    <span
      className="px-2 py-1 inline-block"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        borderRadius: 'var(--radius)',
        fontFamily: 'var(--font-family-roboto)',
        fontSize: 'var(--text-label)',
        fontWeight: 'var(--font-weight-medium)',
      }}
    >
      {level}
    </span>
  );
}

export function StatusBadge({ status }: { status: CandidateQueueItem['status'] }) {
  const colors =
    status === 'Completed'
      ? { bg: 'rgba(39, 117, 87, 0.1)', text: 'var(--chart-2)' }
      : status === 'In Review'
        ? { bg: 'rgba(44, 159, 254, 0.1)', text: 'var(--chart-1)' }
        : status === 'On Hold'
          ? { bg: 'rgba(194, 81, 15, 0.1)', text: 'var(--chart-3)' }
          : { bg: 'rgba(118, 118, 118, 0.1)', text: 'var(--muted)' };

  return (
    <span
      className="px-2 py-1 inline-block"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        borderRadius: 'var(--radius)',
        fontFamily: 'var(--font-family-roboto)',
        fontSize: 'var(--text-label)',
        fontWeight: 'var(--font-weight-medium)',
      }}
    >
      {status}
    </span>
  );
}

export function OutcomeBadge({ outcome }: { outcome: CandidateQueueItem['aiSuggestedOutcome'] }) {
  const colors =
    outcome === 'Eligible'
      ? { bg: 'rgba(39, 117, 87, 0.1)', text: 'var(--chart-2)' }
      : outcome === 'Potential Disqualification'
        ? { bg: 'rgba(181, 9, 81, 0.1)', text: 'var(--chart-4)' }
        : { bg: 'rgba(194, 81, 15, 0.1)', text: 'var(--chart-3)' };

  return (
    <span
      className="px-2 py-1 inline-block"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        borderRadius: 'var(--radius)',
        fontFamily: 'var(--font-family-roboto)',
        fontSize: 'var(--text-label)',
        fontWeight: 'var(--font-weight-medium)',
      }}
    >
      {outcome}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: CandidateQueueItem['priority'] }) {
  const colors =
    priority === 'Urgent'
      ? { bg: 'rgba(181, 9, 81, 0.1)', text: 'var(--chart-4)' }
      : priority === 'High'
        ? { bg: 'rgba(194, 81, 15, 0.1)', text: 'var(--chart-3)' }
        : { bg: 'rgba(118, 118, 118, 0.1)', text: 'var(--muted)' };

  return (
    <span
      className="px-2 py-1 inline-block"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        borderRadius: 'var(--radius)',
        fontFamily: 'var(--font-family-roboto)',
        fontSize: 'var(--text-label)',
        fontWeight: 'var(--font-weight-medium)',
      }}
    >
      {priority}
    </span>
  );
}
