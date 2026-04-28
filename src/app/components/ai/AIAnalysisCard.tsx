import { Shield, TrendingUp } from 'lucide-react';
import type { AIRecommendation } from '../../types';

interface AIAnalysisCardProps {
  recommendation: AIRecommendation;
}

interface RowProps {
  icon: typeof Shield;
  label: string;
  body: string;
}

function Row({ icon: Icon, label, body }: RowProps) {
  return (
    <div>
      <header className="flex items-center gap-2 mb-1.5">
        <Icon className="w-4 h-4 text-primary" />
        <h4 className="text-label font-medium text-foreground">{label}</h4>
      </header>
      <p className="text-base text-muted-foreground leading-relaxed">{body}</p>
    </div>
  );
}

/** Policy alignment + risk assessment, stacked. Confidence is shown on the AI anchor banner. */
export function AIAnalysisCard({ recommendation }: AIAnalysisCardProps) {
  return (
    <section
      aria-label="AI analysis"
      className="rounded-[var(--radius-card)] border border-border-subtle bg-card p-4 space-y-4"
    >
      <Row icon={Shield} label="Policy alignment" body={recommendation.policyAlignment} />
      <Row icon={TrendingUp} label="Risk assessment" body={recommendation.riskAssessment} />
    </section>
  );
}
