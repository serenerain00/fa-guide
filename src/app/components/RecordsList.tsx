import { BackgroundRecord } from '../types';
import { AlertCircle, CheckCircle, Clock, ChevronRight } from 'lucide-react';

interface RecordsListProps {
  records: BackgroundRecord[];
  selectedRecordId: string;
  onSelectRecord: (id: string) => void;
}

export function RecordsList({ records, selectedRecordId, onSelectRecord }: RecordsListProps) {
  return (
    <div className="p-6">
      <h3 style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-medium)', marginBottom: '16px' }}>
        Background Check Results
      </h3>
      
      <div className="space-y-2">
        {records.map(record => (
          <button
            key={record.id}
            onClick={() => onSelectRecord(record.id)}
            className={`w-full text-left p-4 transition-colors ${
              selectedRecordId === record.id 
                ? 'bg-primary/10 border-primary' 
                : 'bg-card hover:bg-secondary/50'
            }`}
            style={{ 
              borderRadius: 'var(--radius-card)',
              border: selectedRecordId === record.id 
                ? '1px solid var(--primary)' 
                : '1px solid var(--border-subtle)'
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span style={{ 
                    fontFamily: 'var(--font-family-roboto)', 
                    fontSize: 'var(--text-base)', 
                    fontWeight: 'var(--font-weight-medium)',
                    color: 'var(--foreground)'
                  }}>
                    {record.type}
                  </span>
                  <RiskBadge level={record.riskLevel} />
                </div>
                
                <div className="flex items-center gap-2 mb-1">
                  <StatusIcon status={record.status} />
                  <span style={{ 
                    fontFamily: 'var(--font-family-roboto)', 
                    fontSize: 'var(--text-label)', 
                    color: 'var(--muted-foreground)'
                  }}>
                    {record.status}
                  </span>
                </div>
                
                {record.jurisdiction && (
                  <div style={{ 
                    fontFamily: 'var(--font-family-roboto)', 
                    fontSize: 'var(--text-label)', 
                    color: 'var(--muted-foreground)',
                    marginBottom: '4px'
                  }}>
                    {record.jurisdiction}
                  </div>
                )}
                
                <div style={{ 
                  fontFamily: 'var(--font-family-roboto)', 
                  fontSize: 'var(--text-label)', 
                  color: 'var(--muted-foreground)'
                }}>
                  {new Date(record.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </div>
              </div>
              
              {selectedRecordId === record.id && (
                <ChevronRight className="w-5 h-5 text-primary flex-shrink-0" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function StatusIcon({ status }: { status: string }) {
  if (status === 'Complete') {
    return <CheckCircle className="w-4 h-4 text-[var(--chart-2)]" />;
  }
  if (status === 'Pending') {
    return <Clock className="w-4 h-4 text-[var(--chart-1)]" />;
  }
  return <AlertCircle className="w-4 h-4 text-[var(--chart-3)]" />;
}

function RiskBadge({ level }: { level: string }) {
  const getColors = () => {
    switch (level) {
      case 'High':
        return { bg: 'rgba(181, 9, 81, 0.1)', text: 'var(--chart-4)' };
      case 'Moderate':
        return { bg: 'rgba(194, 81, 15, 0.1)', text: 'var(--chart-3)' };
      default:
        return { bg: 'rgba(39, 117, 87, 0.1)', text: 'var(--chart-2)' };
    }
  };

  const colors = getColors();

  return (
    <span 
      className="px-2 py-0.5"
      style={{ 
        backgroundColor: colors.bg,
        color: colors.text,
        borderRadius: 'var(--radius)',
        fontFamily: 'var(--font-family-roboto)',
        fontSize: 'var(--text-label)',
        fontWeight: 'var(--font-weight-medium)'
      }}
    >
      {level} Risk
    </span>
  );
}