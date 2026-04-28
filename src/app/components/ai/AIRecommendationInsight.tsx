import type { ReactNode } from 'react';
import { Shield, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';
import type { AIRecommendation } from '../../types';
import { confidenceColor, confidenceBarStyle } from '../../lib/ai/confidenceStyle';
import { FALogoSparkle } from '../fa-guide/FALogoSparkle';

export interface AIRecommendationInsightProps {
  recommendation: AIRecommendation;
  /** e.g. "AI Analysis for Jane Doe" */
  heading: string;
  /** Summary callout uses alert icon in compact contexts, sparkles elsewhere */
  summaryIcon?: 'alert' | 'sparkles';
  /** Right-side actions (e.g. Approve / Review buttons) */
  actions?: ReactNode;
}

export function AIRecommendationInsight({
  recommendation,
  heading,
  summaryIcon = 'alert',
  actions,
}: AIRecommendationInsightProps) {
  const SummaryIcon = summaryIcon === 'sparkles' ? FALogoSparkle : AlertCircle;
  const scoreColor = confidenceColor(recommendation.confidenceScore);

  return (
    <div className="max-w-5xl mx-auto">
      <h3
        style={{
          fontFamily: 'var(--font-family-roboto)',
          fontSize: 'var(--text-h4)',
          fontWeight: 'var(--font-weight-medium)',
          marginBottom: '16px',
          color: 'var(--foreground)',
        }}
      >
        {heading}
      </h3>

      <div
        className="bg-primary/10 p-4 mb-4 border-l-4"
        style={{
          borderLeftColor: 'var(--primary)',
          borderRadius: 'var(--radius)',
        }}
      >
        <div className="flex items-start gap-2">
          <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-family-roboto)',
                fontSize: 'var(--text-label)',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--primary)',
                marginBottom: '4px',
              }}
            >
              Adjudicating
            </h4>
            <p
              style={{
                fontFamily: 'var(--font-family-roboto)',
                fontSize: 'var(--text-base)',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--foreground)',
              }}
            >
              {recommendation.adjudicationFocus}
            </p>
          </div>
        </div>
      </div>

      <div
        className="bg-card p-4 mb-4"
        style={{ borderRadius: 'var(--radius)', border: '1px solid var(--border-subtle)' }}
      >
        <div className="flex items-start gap-2 mb-2">
          <SummaryIcon className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
          <h4
            style={{
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--text-base)',
              fontWeight: 'var(--font-weight-medium)',
              color: 'var(--primary)',
            }}
          >
            AI Summary
          </h4>
        </div>
        <p
          style={{
            fontFamily: 'var(--font-family-roboto)',
            fontSize: 'var(--text-base)',
            color: 'var(--foreground)',
            lineHeight: '1.5',
          }}
        >
          {recommendation.summary}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div
          className="bg-card p-3"
          style={{ borderRadius: 'var(--radius)', border: '1px solid var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-primary" />
            <h4
              style={{
                fontFamily: 'var(--font-family-roboto)',
                fontSize: 'var(--text-label)',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--foreground)',
              }}
            >
              Policy Alignment
            </h4>
          </div>
          <p
            style={{
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--text-base)',
              color: 'var(--muted-foreground)',
              lineHeight: '1.5',
            }}
          >
            {recommendation.policyAlignment}
          </p>
        </div>

        <div
          className="bg-card p-3"
          style={{ borderRadius: 'var(--radius)', border: '1px solid var(--border-subtle)' }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <h4
                style={{
                  fontFamily: 'var(--font-family-roboto)',
                  fontSize: 'var(--text-label)',
                  fontWeight: 'var(--font-weight-medium)',
                  color: 'var(--foreground)',
                }}
              >
                Risk Assessment
              </h4>
            </div>
            <span
              style={{
                fontFamily: 'var(--font-family-roboto)',
                fontSize: 'var(--text-h4)',
                fontWeight: 'var(--font-weight-bold)',
                color: scoreColor,
              }}
            >
              {recommendation.confidenceScore}%
            </span>
          </div>
          <p
            style={{
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--text-base)',
              color: 'var(--muted-foreground)',
              lineHeight: '1.5',
              marginBottom: '8px',
            }}
          >
            {recommendation.riskAssessment}
          </p>
          <div className="mt-2">
            <div className="flex items-center justify-between mb-1">
              <span
                style={{
                  fontFamily: 'var(--font-family-roboto)',
                  fontSize: 'var(--text-label)',
                  color: 'var(--muted-foreground)',
                }}
              >
                Confidence Score
              </span>
            </div>
            <div className="w-full bg-secondary/30 h-2" style={{ borderRadius: 'var(--radius)' }}>
              <div className="h-2 transition-all" style={confidenceBarStyle(recommendation.confidenceScore)} />
            </div>
          </div>
        </div>
      </div>

      <div
        className="bg-card p-4 mt-4"
        style={{ borderRadius: 'var(--radius)', border: '1px solid var(--border-subtle)' }}
      >
        <h4
          style={{
            fontFamily: 'var(--font-family-roboto)',
            fontSize: 'var(--text-base)',
            fontWeight: 'var(--font-weight-medium)',
            color: 'var(--foreground)',
            marginBottom: '12px',
          }}
        >
          Key Factors
        </h4>
        <ul className="space-y-2">
          {recommendation.reasoning.map((reason, idx) => (
            <li key={idx} className="flex gap-2">
              <CheckCircle className="w-4 h-4 text-[var(--chart-2)] flex-shrink-0 mt-1" />
              <span
                style={{
                  fontFamily: 'var(--font-family-roboto)',
                  fontSize: 'var(--text-base)',
                  color: 'var(--foreground)',
                }}
              >
                {reason}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div
        className={`flex items-center pt-4 mt-4 ${actions != null ? 'justify-between flex-wrap gap-4' : ''}`}
        style={{ borderTop: '1px solid var(--border-subtle)' }}
      >
        <div className="flex items-center gap-3">
          <span
            style={{
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--text-base)',
              fontWeight: 'var(--font-weight-medium)',
              color: 'var(--foreground)',
            }}
          >
            AI Suggested Outcome:
          </span>
          <span
            className="px-3 py-1"
            style={{
              backgroundColor:
                recommendation.suggestedOutcome === 'Eligible'
                  ? 'var(--chart-2)'
                  : recommendation.suggestedOutcome === 'Needs Review' ||
                      recommendation.suggestedOutcome === 'On Hold' ||
                      recommendation.suggestedOutcome === 'Decisional'
                    ? 'var(--chart-3)'
                    : 'var(--chart-4)',
              color: 'white',
              borderRadius: 'var(--radius)',
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--text-label)',
              fontWeight: 'var(--font-weight-medium)',
            }}
          >
            {recommendation.suggestedOutcome}
          </span>
        </div>
        {actions}
      </div>
    </div>
  );
}
