/** AI / adjudication outcome labels used in queue, detail, and EA demo data */
export type AISuggestedOutcome =
  | 'Eligible'
  | 'Needs Review'
  | 'Potential Disqualification'
  | 'On Hold'
  | 'Decisional';

export interface CandidateQueueItem {
  id: string;
  caseId: string;
  candidateName: string;
  employer: string;
  position: string;
  riskLevel: 'Low' | 'Moderate' | 'High';
  status: 'Pending Review' | 'In Review' | 'Completed' | 'On Hold';
  aiSuggestedOutcome: AISuggestedOutcome;
  daysInQueue: number;
  priority: 'Normal' | 'High' | 'Urgent';
  hasDispute: boolean;
  submittedDate: string;
  assignedTo?: string;
}

export interface BackgroundRecord {
  id: string;
  type: 'Criminal Record' | 'County Search' | 'Employment Verification' | 'Education Verification';
  status: 'Complete' | 'Pending' | 'Review Required';
  riskLevel: 'Low' | 'Moderate' | 'High';
  jurisdiction?: string;
  date: string;
  details?: CriminalRecordDetails;
}

export interface CriminalRecordDetails {
  offenseType: string;
  chargeDescription: string;
  disposition: string;
  caseDate: string;
  jurisdiction: string;
  severityLevel: 'Low' | 'Moderate' | 'High';
}

export interface AIRecommendation {
  adjudicationFocus: string;
  summary: string;
  policyAlignment: string;
  riskAssessment: string;
  confidenceScore: number;
  suggestedOutcome: AISuggestedOutcome;
  reasoning: string[];
}

export interface CandidateInfo {
  name: string;
  caseId: string;
  employer: string;
  jobRole: string;
  jurisdiction: string;
  reportStatus: string;
  screeningPackage: string;
}