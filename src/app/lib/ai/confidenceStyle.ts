import type { CSSProperties } from 'react';

export function confidenceColor(score: number): string {
  if (score >= 90) return 'var(--chart-2)';
  if (score >= 75) return 'var(--chart-3)';
  return 'var(--chart-4)';
}

export function confidenceBarStyle(score: number): CSSProperties {
  return {
    width: `${score}%`,
    backgroundColor: confidenceColor(score),
    borderRadius: 'var(--radius)',
  };
}
