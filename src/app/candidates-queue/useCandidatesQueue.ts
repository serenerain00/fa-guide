import { useMemo, useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { candidatesQueue } from '../data/mockData';
import type { CandidateQueueItem } from '../types';
import { isSortField, type SortDirection, type SortField } from './queueUi';

export function useCandidatesQueue() {
  const [searchParams] = useSearchParams();
  // Initial sort can be driven by URL — FA Guide navigates with ?sort=X&dir=Y to
  // request a specific sort, and clicking column headers can deep-link too.
  const initialSortField: SortField = (() => {
    const param = searchParams.get('sort');
    return param && isSortField(param) ? param : 'daysInQueue';
  })();
  const initialSortDirection: SortDirection = searchParams.get('dir') === 'asc' ? 'asc' : 'desc';

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [riskFilter, setRiskFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<SortField>(initialSortField);
  const [sortDirection, setSortDirection] = useState<SortDirection>(initialSortDirection);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [selectedCandidates, setSelectedCandidates] = useState<Set<string>>(new Set());
  const [showBulkConfirmation, setShowBulkConfirmation] = useState(false);
  const [bulkAction, setBulkAction] = useState('');

  // Keep sort state in sync with URL params after mount — covers FA Guide's
  // sort intent which navigates to the same path with new query params.
  useEffect(() => {
    const param = searchParams.get('sort');
    if (param && isSortField(param) && param !== sortField) {
      setSortField(param);
    }
    const dir = searchParams.get('dir');
    if ((dir === 'asc' || dir === 'desc') && dir !== sortDirection) {
      setSortDirection(dir);
    }
    // Intentionally not depending on sortField/sortDirection — we only react
    // to URL changes, not to internal state changes (which would loop).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const filteredAndSortedCandidates = useMemo(() => {
    let filtered = candidatesQueue.filter((candidate) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        candidate.candidateName.toLowerCase().includes(q) ||
        candidate.caseId.toLowerCase().includes(q) ||
        candidate.employer.toLowerCase().includes(q);

      const matchesStatus = statusFilter === 'all' || candidate.status === statusFilter;
      const matchesRisk = riskFilter === 'all' || candidate.riskLevel === riskFilter;

      return matchesSearch && matchesStatus && matchesRisk;
    });

    const PRIORITY_ORDER: Record<CandidateQueueItem['priority'], number> = {
      Urgent: 3,
      High: 2,
      Normal: 1,
    };
    const RISK_ORDER: Record<CandidateQueueItem['riskLevel'], number> = {
      High: 3,
      Moderate: 2,
      Low: 1,
    };
    // Status order: action-needed first → done last (intuitive default-asc).
    const STATUS_ORDER: Record<CandidateQueueItem['status'], number> = {
      'Pending Review': 1,
      'In Review': 2,
      'On Hold': 3,
      Completed: 4,
    };
    // Outcome order: most concerning first → cleanest last.
    const OUTCOME_ORDER: Record<CandidateQueueItem['aiSuggestedOutcome'], number> = {
      'Potential Disqualification': 1,
      'Needs Review': 2,
      Decisional: 3,
      'On Hold': 4,
      Eligible: 5,
    };

    filtered.sort((a, b) => {
      let aVal: string | number = a[sortField] ?? '';
      let bVal: string | number = b[sortField] ?? '';

      switch (sortField) {
        case 'priority':
          aVal = PRIORITY_ORDER[a.priority];
          bVal = PRIORITY_ORDER[b.priority];
          break;
        case 'riskLevel':
          aVal = RISK_ORDER[a.riskLevel];
          bVal = RISK_ORDER[b.riskLevel];
          break;
        case 'status':
          aVal = STATUS_ORDER[a.status];
          bVal = STATUS_ORDER[b.status];
          break;
        case 'aiSuggestedOutcome':
          aVal = OUTCOME_ORDER[a.aiSuggestedOutcome];
          bVal = OUTCOME_ORDER[b.aiSuggestedOutcome];
          break;
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [searchQuery, statusFilter, riskFilter, sortField, sortDirection]);

  const stats = useMemo(
    () => ({
      pendingReview: candidatesQueue.filter((c) => c.status === 'Pending Review').length,
      urgent: candidatesQueue.filter((c) => c.priority === 'Urgent' || c.priority === 'High').length,
      withDisputes: candidatesQueue.filter((c) => c.hasDispute).length,
      avgDaysInQueue: Math.round(
        candidatesQueue.reduce((acc, c) => acc + c.daysInQueue, 0) / candidatesQueue.length
      ),
    }),
    []
  );

  const toggleRow = useCallback((id: string) => {
    setExpandedRows((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleSelection = useCallback((id: string) => {
    setSelectedCandidates((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleSelectAll = useCallback(() => {
    setSelectedCandidates((prev) => {
      const allSelected =
        prev.size === filteredAndSortedCandidates.length && filteredAndSortedCandidates.length > 0;
      if (allSelected) return new Set();
      return new Set(filteredAndSortedCandidates.map((c) => c.id));
    });
  }, [filteredAndSortedCandidates]);

  const handleBulkAction = useCallback((action: string) => {
    setBulkAction(action);
    setShowBulkConfirmation(true);
    setTimeout(() => {
      setShowBulkConfirmation(false);
      setSelectedCandidates(new Set());
    }, 3000);
  }, []);

  const handleSort = useCallback(
    (field: SortField) => {
      if (sortField === field) {
        setSortDirection((d) => (d === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortField(field);
        setSortDirection('desc');
      }
    },
    [sortField]
  );

  return {
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    riskFilter,
    setRiskFilter,
    sortField,
    sortDirection,
    expandedRows,
    selectedCandidates,
    showBulkConfirmation,
    bulkAction,
    filteredAndSortedCandidates,
    stats,
    toggleRow,
    toggleSelection,
    toggleSelectAll,
    handleBulkAction,
    handleSort,
  };
}
