import { useState } from 'react';
import { CheckCircle, AlertCircle, XCircle, HelpCircle } from 'lucide-react';

export function AdjudicatorActions() {
  const [notes, setNotes] = useState('');
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleActionClick = (action: string) => {
    setSelectedAction(action);
    setShowConfirmation(true);
    
    // Auto-hide confirmation after 3 seconds
    setTimeout(() => {
      setShowConfirmation(false);
    }, 3000);
  };

  return (
    <div className="p-6" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <h3 style={{ 
        fontFamily: 'var(--font-family-roboto)', 
        fontSize: 'var(--text-base)', 
        fontWeight: 'var(--font-weight-medium)',
        marginBottom: '16px'
      }}>
        Adjudicator Actions
      </h3>

      {/* Confirmation Message */}
      {showConfirmation && selectedAction && (
        <div 
          className="mb-4 p-3 bg-[var(--chart-2)] text-white flex items-center gap-2"
          style={{ borderRadius: 'var(--radius)' }}
        >
          <CheckCircle className="w-5 h-5" />
          <span style={{ 
            fontFamily: 'var(--font-family-roboto)', 
            fontSize: 'var(--text-base)',
            fontWeight: 'var(--font-weight-medium)'
          }}>
            Action "{selectedAction}" recorded successfully
          </span>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2 mb-4">
        <ActionButton 
          icon={<CheckCircle className="w-4 h-4" />}
          label="Approve"
          variant="primary"
          onClick={() => handleActionClick('Approve')}
        />
        <ActionButton 
          icon={<AlertCircle className="w-4 h-4" />}
          label="Review"
          variant="secondary"
          onClick={() => handleActionClick('Review')}
        />
        <ActionButton 
          icon={<XCircle className="w-4 h-4" />}
          label="Disqualify"
          variant="destructive"
          onClick={() => handleActionClick('Disqualify')}
        />
        <ActionButton 
          icon={<HelpCircle className="w-4 h-4" />}
          label="More Info"
          variant="secondary"
          onClick={() => handleActionClick('More Info')}
        />
      </div>

      <div>
        <label style={{ 
          fontFamily: 'var(--font-family-roboto)', 
          fontSize: 'var(--text-label)', 
          color: 'var(--foreground)',
          fontWeight: 'var(--font-weight-medium)',
          display: 'block',
          marginBottom: '8px'
        }}>
          Adjudicator Notes
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Enter your notes about this decision..."
          rows={4}
          className="w-full px-3 py-2 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          style={{ 
            borderRadius: 'var(--radius)',
            fontFamily: 'var(--font-family-roboto)',
            fontSize: 'var(--text-base)'
          }}
        />
      </div>
    </div>
  );
}

function ActionButton({ 
  icon, 
  label, 
  variant,
  onClick
}: { 
  icon: React.ReactNode; 
  label: string; 
  variant: 'primary' | 'secondary' | 'destructive' 
  onClick: () => void;
}) {
  const getStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          bg: 'var(--primary)',
          text: 'var(--primary-foreground)',
          hover: 'hover:opacity-90'
        };
      case 'destructive':
        return {
          bg: 'var(--destructive)',
          text: 'var(--destructive-foreground)',
          hover: 'hover:opacity-90'
        };
      default:
        return {
          bg: 'var(--secondary)',
          text: 'var(--secondary-foreground)',
          hover: 'hover:opacity-80'
        };
    }
  };

  const styles = getStyles();

  return (
    <button
      className={`px-4 py-2 flex items-center justify-center gap-2 transition-opacity ${styles.hover}`}
      style={{ 
        backgroundColor: styles.bg,
        color: styles.text,
        borderRadius: 'var(--radius-button)',
        fontFamily: 'var(--font-family-roboto)',
        fontSize: 'var(--text-base)',
        fontWeight: 'var(--font-weight-medium)'
      }}
      onClick={onClick}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}