import { User, Briefcase, MapPin, FileText, Package } from 'lucide-react';
import { CandidateInfo } from '../types';

export function CandidateSummary({ candidate }: { candidate: CandidateInfo }) {
  return (
    <div className="p-6 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
      <h2 style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-medium)', marginBottom: '16px' }}>
        Candidate Summary
      </h2>
      
      <div className="space-y-3">
        <InfoRow icon={<User className="w-4 h-4" />} label="Candidate Name" value={candidate.name} />
        <InfoRow icon={<FileText className="w-4 h-4" />} label="Case ID" value={candidate.caseId} />
        <InfoRow icon={<Briefcase className="w-4 h-4" />} label="Employer" value={candidate.employer} />
        <InfoRow icon={<Briefcase className="w-4 h-4" />} label="Job Role" value={candidate.jobRole} />
        <InfoRow icon={<MapPin className="w-4 h-4" />} label="Jurisdiction" value={candidate.jurisdiction} />
        <InfoRow icon={<Package className="w-4 h-4" />} label="Screening Package" value={candidate.screeningPackage} />
        
        <div className="pt-2">
          <div className="flex items-center justify-between">
            <span style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--text-label)', color: 'var(--muted-foreground)' }}>
              Report Status
            </span>
            <span 
              className="px-3 py-1 bg-primary text-primary-foreground"
              style={{ 
                borderRadius: 'var(--radius)',
                fontFamily: 'var(--font-family-roboto)',
                fontSize: 'var(--text-label)',
                fontWeight: 'var(--font-weight-medium)'
              }}
            >
              {candidate.reportStatus}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <div className="text-muted-foreground mt-1">{icon}</div>
      <div className="flex-1">
        <div style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--text-label)', color: 'var(--muted-foreground)' }}>
          {label}
        </div>
        <div style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--text-base)', color: 'var(--foreground)', fontWeight: 'var(--font-weight-medium)' }}>
          {value}
        </div>
      </div>
    </div>
  );
}