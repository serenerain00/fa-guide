import { BackgroundRecord } from '../types';
import { Calendar, MapPin, Scale, FileText, AlertTriangle } from 'lucide-react';

interface RecordDetailsProps {
  record: BackgroundRecord;
}

export function RecordDetails({ record }: RecordDetailsProps) {
  const isCriminalRecord = record.type === 'Criminal Record' && record.details;

  return (
    <div 
      className="bg-card p-6"
      style={{ 
        borderRadius: 'var(--radius-card)',
        boxShadow: 'var(--elevation-sm)',
        border: '1px solid var(--border-subtle)'
      }}
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 style={{ 
            fontFamily: 'var(--font-family-roboto)', 
            fontSize: 'var(--text-h3)', 
            fontWeight: 'var(--font-weight-medium)',
            marginBottom: '8px'
          }}>
            {record.type === 'Criminal Record' ? 'Criminal Record Details' : record.type}
          </h2>
          <div className="flex items-center gap-2">
            <span 
              className="px-3 py-1"
              style={{ 
                backgroundColor: record.status === 'Complete' ? 'rgba(39, 117, 87, 0.1)' : 'rgba(194, 81, 15, 0.1)',
                color: record.status === 'Complete' ? 'var(--chart-2)' : 'var(--chart-3)',
                borderRadius: 'var(--radius)',
                fontFamily: 'var(--font-family-roboto)',
                fontSize: 'var(--text-label)',
                fontWeight: 'var(--font-weight-medium)'
              }}
            >
              {record.status}
            </span>
          </div>
        </div>
        
        <RiskIndicator level={record.riskLevel} />
      </div>

      {isCriminalRecord ? (
        <div className="space-y-6">
          <DetailField 
            icon={<AlertTriangle className="w-5 h-5" />}
            label="Offense Type" 
            value={record.details.offenseType} 
          />
          <DetailField 
            icon={<FileText className="w-5 h-5" />}
            label="Charge Description" 
            value={record.details.chargeDescription} 
          />
          <DetailField 
            icon={<Scale className="w-5 h-5" />}
            label="Disposition" 
            value={record.details.disposition} 
          />
          <DetailField 
            icon={<Calendar className="w-5 h-5" />}
            label="Case Date" 
            value={new Date(record.details.caseDate).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })} 
          />
          <DetailField 
            icon={<MapPin className="w-5 h-5" />}
            label="Jurisdiction" 
            value={record.details.jurisdiction} 
          />
          <DetailField 
            icon={<AlertTriangle className="w-5 h-5" />}
            label="Severity Level" 
            value={record.details.severityLevel} 
          />
        </div>
      ) : (
        <div className="space-y-6">
          <DetailField 
            icon={<FileText className="w-5 h-5" />}
            label="Type" 
            value={record.type} 
          />
          <DetailField 
            icon={<Calendar className="w-5 h-5" />}
            label="Date Completed" 
            value={new Date(record.date).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })} 
          />
          {record.jurisdiction && record.jurisdiction !== 'N/A' && (
            <DetailField 
              icon={<MapPin className="w-5 h-5" />}
              label="Jurisdiction" 
              value={record.jurisdiction} 
            />
          )}
          <div 
            className="bg-primary/5 border border-primary/20 p-4 mt-4"
            style={{ borderRadius: 'var(--radius)' }}
          >
            <p style={{ 
              fontFamily: 'var(--font-family-roboto)', 
              fontSize: 'var(--text-base)', 
              color: 'var(--foreground)' 
            }}>
              {record.type === 'County Search' && 'County-level criminal background search completed with no records found.'}
              {record.type === 'Employment Verification' && 'Previous employment verified successfully. All dates and positions confirmed.'}
              {record.type === 'Education Verification' && 'Educational credentials verified with institution. Degree and dates confirmed.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailField({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <div className="text-muted-foreground mt-1">{icon}</div>
      <div className="flex-1">
        <div style={{ 
          fontFamily: 'var(--font-family-roboto)', 
          fontSize: 'var(--text-label)', 
          color: 'var(--muted-foreground)',
          marginBottom: '4px'
        }}>
          {label}
        </div>
        <div style={{ 
          fontFamily: 'var(--font-family-roboto)', 
          fontSize: 'var(--text-base)', 
          color: 'var(--foreground)',
          fontWeight: 'var(--font-weight-medium)'
        }}>
          {value}
        </div>
      </div>
    </div>
  );
}

function RiskIndicator({ level }: { level: string }) {
  const getStyles = () => {
    switch (level) {
      case 'High':
        return { 
          bg: 'rgba(181, 9, 81, 0.1)', 
          border: 'var(--chart-4)', 
          text: 'var(--chart-4)',
          dot: 'var(--chart-4)'
        };
      case 'Moderate':
        return { 
          bg: 'rgba(194, 81, 15, 0.1)', 
          border: 'var(--chart-3)', 
          text: 'var(--chart-3)',
          dot: 'var(--chart-3)'
        };
      default:
        return { 
          bg: 'rgba(39, 117, 87, 0.1)', 
          border: 'var(--chart-2)', 
          text: 'var(--chart-2)',
          dot: 'var(--chart-2)'
        };
    }
  };

  const styles = getStyles();

  return (
    <div 
      className="px-4 py-3 flex items-center gap-3"
      style={{ 
        backgroundColor: styles.bg,
        border: `2px solid ${styles.border}`,
        borderRadius: 'var(--radius)'
      }}
    >
      <div 
        className="w-3 h-3 rounded-full flex-shrink-0"
        style={{ backgroundColor: styles.dot }}
      />
      <div>
        <div style={{ 
          fontFamily: 'var(--font-family-roboto)', 
          fontSize: 'var(--text-label)', 
          color: styles.text,
          letterSpacing: '0.5px',
          marginBottom: '2px',
          fontWeight: 'var(--font-weight-medium)'
        }}>
          RISK LEVEL
        </div>
        <div style={{ 
          fontFamily: 'var(--font-family-roboto)', 
          fontSize: 'var(--text-h4)', 
          color: styles.text,
          fontWeight: 'var(--font-weight-bold)'
        }}>
          {level}
        </div>
      </div>
    </div>
  );
}