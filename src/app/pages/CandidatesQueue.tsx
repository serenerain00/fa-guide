import { Fragment } from 'react';
import { useNavigate } from 'react-router';
import { aiRecommendations, candidatesQueue } from '../data/mockData';
import {
  Search,
  Clock,
  AlertTriangle,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { AIRecommendationInsight } from '../components/ai/AIRecommendationInsight';
import { useCandidatesQueue } from '../candidates-queue/useCandidatesQueue';
import {
  StatCard,
  TableHeader,
  RiskBadge,
  StatusBadge,
  OutcomeBadge,
  PriorityBadge,
} from '../candidates-queue/queueUi';

export function CandidatesQueue() {
  const navigate = useNavigate();
  const {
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
  } = useCandidatesQueue();

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card shadow-[var(--elevation-md)]" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1
                style={{
                  fontFamily: 'var(--font-family-roboto)',
                  fontSize: 'var(--text-h2)',
                  fontWeight: 'var(--font-weight-medium)',
                }}
              >
                Adjudication Queue
              </h1>
              <p
                style={{
                  fontFamily: 'var(--font-family-roboto)',
                  fontSize: 'var(--text-base)',
                  color: 'var(--muted-foreground)',
                  marginTop: '4px',
                }}
              >
                Review and process background screening cases
              </p>
            </div>
            <button
              onClick={() => navigate('/home')}
              className="px-4 py-2 bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              style={{
                borderRadius: 'var(--radius-button)',
                fontFamily: 'var(--font-family-roboto)',
                fontSize: 'var(--text-base)',
                fontWeight: 'var(--font-weight-medium)',
              }}
            >
              View EA Platform Demo
            </button>
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatCard label="Pending Review" value={stats.pendingReview} icon={<Clock className="w-5 h-5" />} color="var(--chart-1)" />
          <StatCard label="High Priority" value={stats.urgent} icon={<AlertTriangle className="w-5 h-5" />} color="var(--chart-3)" />
          <StatCard label="With Disputes" value={stats.withDisputes} icon={<AlertTriangle className="w-5 h-5" />} color="var(--chart-4)" />
          <StatCard label="Avg Days in Queue" value={stats.avgDaysInQueue} icon={<Clock className="w-5 h-5" />} color="var(--muted)" />
        </div>

        {showBulkConfirmation && (
          <div className="mb-4 p-3 bg-[var(--chart-2)] text-white flex items-center gap-2" style={{ borderRadius: 'var(--radius)' }}>
            <CheckCircle className="w-5 h-5" />
            <span
              style={{
                fontFamily: 'var(--font-family-roboto)',
                fontSize: 'var(--text-base)',
                fontWeight: 'var(--font-weight-medium)',
              }}
            >
              Bulk action &quot;{bulkAction}&quot; applied to {selectedCandidates.size} candidate(s)
            </span>
          </div>
        )}

        {selectedCandidates.size > 0 && (
          <div
            className="bg-primary/10 p-4 mb-4 flex items-center justify-between"
            style={{ borderRadius: 'var(--radius-card)', border: '1px solid var(--primary)' }}
          >
            <span
              style={{
                fontFamily: 'var(--font-family-roboto)',
                fontSize: 'var(--text-base)',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--foreground)',
              }}
            >
              {selectedCandidates.size} candidate(s) selected
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => handleBulkAction('Approve')}
                className="px-4 py-2 bg-[var(--chart-2)] text-white hover:opacity-90 transition-opacity"
                style={{
                  borderRadius: 'var(--radius-button)',
                  fontFamily: 'var(--font-family-roboto)',
                  fontSize: 'var(--text-base)',
                  fontWeight: 'var(--font-weight-medium)',
                }}
              >
                Approve All
              </button>
              <button
                onClick={() => handleBulkAction('Needs Review')}
                className="px-4 py-2 bg-[var(--chart-3)] text-white hover:opacity-90 transition-opacity"
                style={{
                  borderRadius: 'var(--radius-button)',
                  fontFamily: 'var(--font-family-roboto)',
                  fontSize: 'var(--text-base)',
                  fontWeight: 'var(--font-weight-medium)',
                }}
              >
                Mark for Review
              </button>
              <button
                onClick={() => handleBulkAction('Disqualify')}
                className="px-4 py-2 bg-[var(--chart-4)] text-white hover:opacity-90 transition-opacity"
                style={{
                  borderRadius: 'var(--radius-button)',
                  fontFamily: 'var(--font-family-roboto)',
                  fontSize: 'var(--text-base)',
                  fontWeight: 'var(--font-weight-medium)',
                }}
              >
                Disqualify All
              </button>
            </div>
          </div>
        )}

        <div
          className="bg-card p-4 mb-4"
          style={{
            borderRadius: 'var(--radius-card)',
            boxShadow: 'var(--elevation-sm)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, case ID, or employer..."
                  className="w-full pl-10 pr-3 py-2 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                  style={{
                    borderRadius: 'var(--radius)',
                    fontFamily: 'var(--font-family-roboto)',
                    fontSize: 'var(--text-base)',
                  }}
                />
              </div>
            </div>
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                style={{
                  borderRadius: 'var(--radius)',
                  fontFamily: 'var(--font-family-roboto)',
                  fontSize: 'var(--text-base)',
                }}
              >
                <option value="all">All Statuses</option>
                <option value="Pending Review">Pending Review</option>
                <option value="In Review">In Review</option>
                <option value="On Hold">On Hold</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div>
              <select
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value)}
                className="px-3 py-2 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                style={{
                  borderRadius: 'var(--radius)',
                  fontFamily: 'var(--font-family-roboto)',
                  fontSize: 'var(--text-base)',
                }}
              >
                <option value="all">All Risk Levels</option>
                <option value="Low">Low Risk</option>
                <option value="Moderate">Moderate Risk</option>
                <option value="High">High Risk</option>
              </select>
            </div>
          </div>
        </div>

        <div
          className="bg-card border border-border overflow-hidden"
          style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--elevation-sm)' }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary/50" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <tr>
                  <th className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={
                        selectedCandidates.size === filteredAndSortedCandidates.length &&
                        filteredAndSortedCandidates.length > 0
                      }
                      onChange={toggleSelectAll}
                    />
                  </th>
                  <th className="px-4 py-3" />
                  <TableHeader
                    label="Candidate"
                    sortable
                    field="candidateName"
                    currentSort={sortField}
                    direction={sortDirection}
                    onSort={handleSort}
                  />
                  <TableHeader label="Case ID" />
                  <TableHeader
                    label="Employer / Position"
                    sortable
                    field="employer"
                    currentSort={sortField}
                    direction={sortDirection}
                    onSort={handleSort}
                  />
                  <TableHeader
                    label="Risk Level"
                    sortable
                    field="riskLevel"
                    currentSort={sortField}
                    direction={sortDirection}
                    onSort={handleSort}
                  />
                  <TableHeader
                    label="Status"
                    sortable
                    field="status"
                    currentSort={sortField}
                    direction={sortDirection}
                    onSort={handleSort}
                  />
                  <TableHeader
                    label="AI Suggested Outcome"
                    sortable
                    field="aiSuggestedOutcome"
                    currentSort={sortField}
                    direction={sortDirection}
                    onSort={handleSort}
                  />
                  <TableHeader
                    label="Priority"
                    sortable
                    field="priority"
                    currentSort={sortField}
                    direction={sortDirection}
                    onSort={handleSort}
                  />
                  <TableHeader
                    label="Days in Queue"
                    sortable
                    field="daysInQueue"
                    currentSort={sortField}
                    direction={sortDirection}
                    onSort={handleSort}
                  />
                  <TableHeader label="Actions" />
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedCandidates.map((candidate, index) => {
                  const isExpanded = expandedRows.has(candidate.id);
                  const isSelected = selectedCandidates.has(candidate.id);
                  const recommendation = aiRecommendations[candidate.id];

                  const rows = [
                    <tr
                      key={candidate.id}
                      className={`hover:bg-secondary/30 transition-colors ${
                        index % 2 === 0 ? '' : 'bg-secondary/10'
                      } ${isSelected ? 'bg-primary/10' : ''}`}
                      style={{ borderBottom: '1px solid var(--border-subtle)' }}
                    >
                      <td className="px-4 py-3">
                        <input type="checkbox" checked={isSelected} onChange={() => toggleSelection(candidate.id)} />
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggleRow(candidate.id)}
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div
                          style={{
                            fontFamily: 'var(--font-family-roboto)',
                            fontSize: 'var(--text-base)',
                            fontWeight: 'var(--font-weight-medium)',
                            color: 'var(--foreground)',
                          }}
                        >
                          {candidate.candidateName}
                        </div>
                        {candidate.assignedTo && (
                          <div
                            style={{
                              fontFamily: 'var(--font-family-roboto)',
                              fontSize: 'var(--text-label)',
                              color: 'var(--muted-foreground)',
                            }}
                          >
                            Assigned to: {candidate.assignedTo}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div
                          style={{
                            fontFamily: 'var(--font-family-roboto)',
                            fontSize: 'var(--text-base)',
                            color: 'var(--foreground)',
                          }}
                        >
                          {candidate.caseId}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div
                          style={{
                            fontFamily: 'var(--font-family-roboto)',
                            fontSize: 'var(--text-base)',
                            color: 'var(--foreground)',
                          }}
                        >
                          {candidate.employer}
                        </div>
                        <div
                          style={{
                            fontFamily: 'var(--font-family-roboto)',
                            fontSize: 'var(--text-label)',
                            color: 'var(--muted-foreground)',
                          }}
                        >
                          {candidate.position}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <RiskBadge level={candidate.riskLevel} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <StatusBadge status={candidate.status} />
                          {candidate.hasDispute && (
                            <span
                              className="px-2 py-0.5 bg-destructive/10 text-destructive"
                              style={{
                                borderRadius: 'var(--radius)',
                                fontFamily: 'var(--font-family-roboto)',
                                fontSize: 'var(--text-label)',
                                fontWeight: 'var(--font-weight-medium)',
                              }}
                            >
                              Dispute
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <OutcomeBadge outcome={candidate.aiSuggestedOutcome} />
                      </td>
                      <td className="px-4 py-3">
                        <PriorityBadge priority={candidate.priority} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-muted-foreground" />
                          <span
                            style={{
                              fontFamily: 'var(--font-family-roboto)',
                              fontSize: 'var(--text-base)',
                              color: 'var(--foreground)',
                            }}
                          >
                            {candidate.daysInQueue}d
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => navigate(`/candidate/${candidate.id}`)}
                          className="px-3 py-1.5 bg-primary text-primary-foreground hover:opacity-90 transition-opacity flex items-center gap-1"
                          style={{
                            borderRadius: 'var(--radius-button)',
                            fontFamily: 'var(--font-family-roboto)',
                            fontSize: 'var(--text-label)',
                            fontWeight: 'var(--font-weight-medium)',
                          }}
                        >
                          Review
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>,
                  ];

                  if (isExpanded && recommendation) {
                    rows.push(
                      <tr key={`${candidate.id}-expanded`} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                        <td colSpan={11} className="px-4 py-4 bg-primary/5">
                          <AIRecommendationInsight
                            recommendation={recommendation}
                            heading={`AI Analysis for ${candidate.candidateName}`}
                            actions={
                              <div className="flex gap-2 flex-wrap justify-end">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    alert(`Approved candidate: ${candidate.candidateName}`);
                                  }}
                                  className="px-4 py-2 bg-[var(--chart-2)] text-white hover:opacity-90 transition-opacity flex items-center gap-2"
                                  style={{
                                    borderRadius: 'var(--radius-button)',
                                    fontFamily: 'var(--font-family-roboto)',
                                    fontSize: 'var(--text-base)',
                                    fontWeight: 'var(--font-weight-medium)',
                                  }}
                                >
                                  <CheckCircle className="w-4 h-4" />
                                  Approve
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    alert(`Marked for review: ${candidate.candidateName}`);
                                  }}
                                  className="px-4 py-2 bg-[var(--chart-3)] text-white hover:opacity-90 transition-opacity flex items-center gap-2"
                                  style={{
                                    borderRadius: 'var(--radius-button)',
                                    fontFamily: 'var(--font-family-roboto)',
                                    fontSize: 'var(--text-base)',
                                    fontWeight: 'var(--font-weight-medium)',
                                  }}
                                >
                                  <AlertCircle className="w-4 h-4" />
                                  Needs Review
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    alert(`Disqualified candidate: ${candidate.candidateName}`);
                                  }}
                                  className="px-4 py-2 bg-[var(--chart-4)] text-white hover:opacity-90 transition-opacity flex items-center gap-2"
                                  style={{
                                    borderRadius: 'var(--radius-button)',
                                    fontFamily: 'var(--font-family-roboto)',
                                    fontSize: 'var(--text-base)',
                                    fontWeight: 'var(--font-weight-medium)',
                                  }}
                                >
                                  <XCircle className="w-4 h-4" />
                                  Disqualify
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    navigate(`/candidate/${candidate.id}`);
                                  }}
                                  className="px-4 py-2 bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:opacity-90 transition-opacity flex items-center gap-2"
                                  style={{
                                    borderRadius: 'var(--radius-button)',
                                    fontFamily: 'var(--font-family-roboto)',
                                    fontSize: 'var(--text-base)',
                                    fontWeight: 'var(--font-weight-medium)',
                                  }}
                                >
                                  <ChevronRight className="w-4 h-4" />
                                  Full Review
                                </button>
                              </div>
                            }
                          />
                        </td>
                      </tr>
                    );
                  }

                  return <Fragment key={candidate.id}>{rows}</Fragment>;
                })}
              </tbody>
            </table>
          </div>

          {filteredAndSortedCandidates.length === 0 && (
            <div className="p-12 text-center">
              <p style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--text-base)', color: 'var(--muted-foreground)' }}>
                No candidates found matching your filters.
              </p>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--text-label)', color: 'var(--muted-foreground)' }}>
            Showing {filteredAndSortedCandidates.length} of {candidatesQueue.length} candidates
          </p>
          <p style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--text-label)', color: 'var(--muted-foreground)' }}>
            Last updated: {new Date().toLocaleTimeString()}
          </p>
        </div>
      </div>
    </div>
  );
}
