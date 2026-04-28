import { CandidateQueueItem, BackgroundRecord, AIRecommendation, CandidateInfo } from '../types';

export const candidatesQueue: CandidateQueueItem[] = [
  {
    id: 'cand-001',
    caseId: 'ADJ-2026-4782',
    candidateName: 'Sarah Mitchell',
    employer: 'Acme Healthcare Solutions',
    position: 'Registered Nurse',
    riskLevel: 'Low',
    status: 'Pending Review',
    aiSuggestedOutcome: 'Eligible',
    daysInQueue: 2,
    priority: 'Normal',
    hasDispute: false,
    submittedDate: '2026-03-07',
    assignedTo: 'You'
  },
  {
    id: 'cand-002',
    caseId: 'ADJ-2026-4781',
    candidateName: 'Marcus Johnson',
    employer: 'TechCorp Industries',
    position: 'Software Engineer',
    riskLevel: 'High',
    status: 'Pending Review',
    aiSuggestedOutcome: 'Needs Review',
    daysInQueue: 5,
    priority: 'High',
    hasDispute: false,
    submittedDate: '2026-03-04',
    assignedTo: 'You'
  },
  {
    id: 'cand-003',
    caseId: 'ADJ-2026-4780',
    candidateName: 'Emily Rodriguez',
    employer: 'Global Finance Corp',
    position: 'Financial Analyst',
    riskLevel: 'Moderate',
    status: 'In Review',
    aiSuggestedOutcome: 'Eligible',
    daysInQueue: 3,
    priority: 'Normal',
    hasDispute: false,
    submittedDate: '2026-03-06',
    assignedTo: 'Jane Smith'
  },
  {
    id: 'cand-004',
    caseId: 'ADJ-2026-4779',
    candidateName: 'David Chen',
    employer: 'RetailMax Group',
    position: 'Store Manager',
    riskLevel: 'Low',
    status: 'Pending Review',
    aiSuggestedOutcome: 'Eligible',
    daysInQueue: 1,
    priority: 'Normal',
    hasDispute: false,
    submittedDate: '2026-03-08'
  },
  {
    id: 'cand-005',
    caseId: 'ADJ-2026-4778',
    candidateName: 'Jennifer Williams',
    employer: 'Education First Academy',
    position: 'High School Teacher',
    riskLevel: 'Moderate',
    status: 'Pending Review',
    aiSuggestedOutcome: 'Needs Review',
    daysInQueue: 7,
    priority: 'Urgent',
    hasDispute: false,
    submittedDate: '2026-03-02',
    assignedTo: 'You'
  },
  {
    id: 'cand-006',
    caseId: 'ADJ-2026-4777',
    candidateName: 'Robert Anderson',
    employer: 'Transport Logistics LLC',
    position: 'CDL Driver',
    riskLevel: 'High',
    status: 'Pending Review',
    aiSuggestedOutcome: 'Potential Disqualification',
    daysInQueue: 4,
    priority: 'High',
    hasDispute: true,
    submittedDate: '2026-03-05',
    assignedTo: 'You'
  },
  {
    id: 'cand-007',
    caseId: 'ADJ-2026-4776',
    candidateName: 'Lisa Taylor',
    employer: 'Acme Healthcare Solutions',
    position: 'Medical Assistant',
    riskLevel: 'Low',
    status: 'Completed',
    aiSuggestedOutcome: 'Eligible',
    daysInQueue: 8,
    priority: 'Normal',
    hasDispute: false,
    submittedDate: '2026-03-01',
    assignedTo: 'You'
  },
  {
    id: 'cand-008',
    caseId: 'ADJ-2026-4775',
    candidateName: 'Michael Brown',
    employer: 'SecureBank Financial',
    position: 'Branch Manager',
    riskLevel: 'Moderate',
    status: 'On Hold',
    aiSuggestedOutcome: 'Needs Review',
    daysInQueue: 6,
    priority: 'High',
    hasDispute: true,
    submittedDate: '2026-03-03',
    assignedTo: 'John Doe'
  }
];

export const getCandidateData = (candidateId: string): { candidate: CandidateInfo; records: BackgroundRecord[] } | null => {
  const queueItem = candidatesQueue.find(c => c.id === candidateId);
  if (!queueItem) return null;

  // Return appropriate data based on candidate
  if (candidateId === 'cand-001') {
    return {
      candidate: {
        name: 'Sarah Mitchell',
        caseId: 'ADJ-2026-4782',
        employer: 'Acme Healthcare Solutions',
        jobRole: 'Registered Nurse',
        jurisdiction: 'California',
        reportStatus: 'Complete',
        screeningPackage: 'Healthcare Professional Plus'
      },
      records: [
        {
          id: '1',
          type: 'Criminal Record',
          status: 'Review Required',
          riskLevel: 'Low',
          jurisdiction: 'Los Angeles County, CA',
          date: '2019-03-15',
          details: {
            offenseType: 'Misdemeanor',
            chargeDescription: 'Petty Theft',
            disposition: 'Dismissed',
            caseDate: '2019-03-15',
            jurisdiction: 'Los Angeles County Superior Court',
            severityLevel: 'Low'
          }
        },
        {
          id: '2',
          type: 'Criminal Record',
          status: 'Review Required',
          riskLevel: 'Moderate',
          jurisdiction: 'Orange County, CA',
          date: '2017-08-22',
          details: {
            offenseType: 'Misdemeanor',
            chargeDescription: 'DUI',
            disposition: 'Convicted - Probation Completed',
            caseDate: '2017-08-22',
            jurisdiction: 'Orange County Superior Court',
            severityLevel: 'Moderate'
          }
        },
        {
          id: '3',
          type: 'County Search',
          status: 'Complete',
          riskLevel: 'Low',
          jurisdiction: 'San Diego County, CA',
          date: '2026-03-01'
        },
        {
          id: '4',
          type: 'Employment Verification',
          status: 'Complete',
          riskLevel: 'Low',
          jurisdiction: 'N/A',
          date: '2026-02-28'
        },
        {
          id: '5',
          type: 'Education Verification',
          status: 'Complete',
          riskLevel: 'Low',
          jurisdiction: 'N/A',
          date: '2026-02-28'
        }
      ]
    };
  }

  // Default mock data for other candidates
  return {
    candidate: {
      name: queueItem.candidateName,
      caseId: queueItem.caseId,
      employer: queueItem.employer,
      jobRole: queueItem.position,
      jurisdiction: 'California',
      reportStatus: 'Complete',
      screeningPackage: 'Standard Background Check'
    },
    records: [
      {
        id: '1',
        type: 'Criminal Record',
        status: 'Complete',
        riskLevel: queueItem.riskLevel,
        jurisdiction: 'County, State',
        date: '2026-03-01'
      }
    ]
  };
};

export const aiRecommendations: Record<string, AIRecommendation> = {
  'cand-001': {
    adjudicationFocus: '2 Criminal Records: Petty Theft (Dismissed, 2019) and DUI (Convicted, 2017)',
    summary: 'Candidate has two minor offenses from 7+ years ago. One charge was dismissed, and the other (DUI) was successfully resolved with completed probation. No pattern of criminal behavior. Time elapsed and successful rehabilitation indicate low current risk.',
    policyAlignment: 'Both offenses fall outside the employer\'s 5-year lookback period for healthcare positions. The dismissed charge is excluded per policy, and the DUI does not disqualify for non-driving roles.',
    riskAssessment: 'Low risk. Historical offenses with significant time elapsed, no recent incidents, and successful probation completion. Healthcare role does not involve driving.',
    confidenceScore: 92,
    suggestedOutcome: 'Eligible',
    reasoning: [
      'Petty theft charge (2019) was dismissed - no conviction on record',
      'DUI offense (2017) is 9 years old and probation completed successfully',
      'Both offenses exceed employer\'s 5-year lookback period',
      'Position does not require driving responsibilities',
      'No pattern of similar offenses or recent criminal activity',
      'Compliant with California Fair Chance Act and healthcare employment standards'
    ]
  },
  'cand-002': {
    adjudicationFocus: '1 Felony Conviction: Computer Fraud (2023)',
    summary: 'Candidate has a felony conviction for computer fraud from 3 years ago. Given the position involves software development and access to sensitive systems, this presents a significant risk that requires careful review.',
    policyAlignment: 'This offense falls within the employer\'s lookback period and directly relates to the position\'s job responsibilities. Policy requires senior management approval for positions with system access.',
    riskAssessment: 'High risk. The offense is recent, directly job-related, and the position involves similar responsibilities to the criminal conduct. Requires thorough individualized assessment.',
    confidenceScore: 87,
    suggestedOutcome: 'Needs Review',
    reasoning: [
      'Felony computer fraud conviction from 2023 (3 years ago)',
      'Offense directly relates to software engineering responsibilities',
      'Position requires access to proprietary systems and sensitive data',
      'Conviction falls within employer\'s 7-year lookback period',
      'No evidence of rehabilitation or restitution completion',
      'Requires individualized assessment per EEOC guidelines'
    ]
  },
  'cand-003': {
    adjudicationFocus: 'Clean Background: No Criminal Records Found',
    summary: 'Clean background check with no criminal records found. Employment and education verifications completed successfully with no discrepancies.',
    policyAlignment: 'Candidate meets all background check requirements for financial analyst position. No policy concerns identified.',
    riskAssessment: 'No risk identified. All verifications completed successfully.',
    confidenceScore: 98,
    suggestedOutcome: 'Eligible',
    reasoning: [
      'No criminal records found in any searched jurisdictions',
      'Employment history verified with no gaps or discrepancies',
      'Education credentials confirmed from accredited institution',
      'All reference checks completed with positive feedback',
      'Meets all employer requirements for financial services role'
    ]
  },
  'cand-004': {
    adjudicationFocus: 'Clean Background: No Criminal Records Found',
    summary: 'Background check complete with no adverse findings. Candidate has clean criminal history and verified work experience in retail management.',
    policyAlignment: 'All background check components meet employer standards for retail management positions.',
    riskAssessment: 'No risk identified. Straightforward approval case.',
    confidenceScore: 97,
    suggestedOutcome: 'Eligible',
    reasoning: [
      'No criminal records in any searched jurisdictions',
      'Previous retail management experience verified',
      'References provided positive employment feedback',
      'No gaps in employment history',
      'Meets all retailer\'s hiring requirements'
    ]
  },
  'cand-005': {
    adjudicationFocus: '1 Misdemeanor Conviction: Contributing to Delinquency of a Minor (2022)',
    summary: 'Candidate has a misdemeanor conviction for contributing to the delinquency of a minor from 4 years ago. Given the role involves working directly with high school students, this requires careful consideration despite being outside the typical lookback period.',
    policyAlignment: 'While the offense is 4 years old, the education sector has stricter policies for offenses involving minors. This requires review by the school\'s administration and may require additional documentation.',
    riskAssessment: 'Moderate to High risk. The offense nature directly relates to the population served. Requires individualized assessment and potentially additional safeguards.',
    confidenceScore: 73,
    suggestedOutcome: 'Needs Review',
    reasoning: [
      'Misdemeanor involving a minor from 2022 (4 years ago)',
      'Offense directly relates to working with student population',
      'Education sector has heightened scrutiny for minor-related offenses',
      'State education licensing board may have additional restrictions',
      'Requires review of circumstances and rehabilitation evidence',
      'May need special approval from district administration'
    ]
  },
  'cand-006': {
    adjudicationFocus: '3 DUI Convictions (2024, 2021, 2019) - Active Dispute Filed',
    summary: 'Multiple DUI convictions including one within the last 2 years. Position requires CDL and regular driving. Candidate has filed a dispute claiming one record belongs to a different person with similar name.',
    policyAlignment: 'Multiple DUI offenses within lookback period are disqualifying for CDL driver positions per DOT regulations and employer policy. However, dispute must be resolved before final decision.',
    riskAssessment: 'High risk for driving position. Multiple DUIs indicate pattern of behavior. Federal regulations prohibit hiring for safety-sensitive positions.',
    confidenceScore: 68,
    suggestedOutcome: 'Potential Disqualification',
    reasoning: [
      'Three DUI convictions, most recent from 2024 (2 years ago)',
      'Pattern of repeated offenses demonstrates ongoing risk',
      'CDL position is safety-sensitive under DOT regulations',
      'Active dispute filed - requires verification before final determination',
      'Federal Motor Carrier Safety regulations restrict hiring',
      'Insurance liability concerns for commercial driving role'
    ]
  },
  'cand-007': {
    adjudicationFocus: 'Clean Background: No Criminal Records Found',
    summary: 'Background check completed with no adverse findings. All verifications successful for healthcare position.',
    policyAlignment: 'Candidate meets all requirements for medical assistant role with no concerns identified.',
    riskAssessment: 'No risk identified.',
    confidenceScore: 99,
    suggestedOutcome: 'Eligible',
    reasoning: [
      'No criminal records found',
      'Healthcare certifications verified and current',
      'Employment history confirmed with positive references',
      'Education credentials verified',
      'Meets all healthcare sector requirements'
    ]
  },
  'cand-008': {
    adjudicationFocus: '1 Fraud Conviction (2021) - Active Dispute Filed',
    summary: 'Candidate has a fraud conviction from 5 years ago related to financial misrepresentation. Given the branch manager role involves handling money and financial decisions, this requires careful review. Candidate has disputed some details of the conviction.',
    policyAlignment: 'Financial crimes within 7-year period require executive review for banking positions. The dispute adds complexity and must be resolved before proceeding.',
    riskAssessment: 'High risk for financial services role. Fraud conviction directly relates to position responsibilities. Dispute resolution needed.',
    confidenceScore: 71,
    suggestedOutcome: 'Needs Review',
    reasoning: [
      'Fraud conviction from 2021 (5 years ago) within lookback period',
      'Offense directly relates to banking and financial management duties',
      'Position involves fiduciary responsibilities and cash handling',
      'Active dispute filed regarding conviction details',
      'Banking regulations require careful review of financial crimes',
      'Requires individualized assessment and executive approval'
    ]
  },
  // Record-level recommendations (used in detail page)
  '1': {
    adjudicationFocus: 'Petty Theft - Dismissed (2019)',
    summary: 'This offense occurred 7 years ago and falls outside the employer\'s adjudication lookback period. The charge was dismissed and does not appear on the candidate\'s record.',
    policyAlignment: 'Based on the employer\'s hiring policy, this offense is not disqualifying. Dismissed charges are typically excluded from consideration.',
    riskAssessment: 'Low risk based on offense type, dismissal status, and time elapsed since incident.',
    confidenceScore: 95,
    suggestedOutcome: 'Eligible',
    reasoning: [
      'Offense date (2019) exceeds employer\'s 5-year lookback period',
      'Charge was dismissed - no conviction on record',
      'Petty theft classified as low-severity misdemeanor',
      'No pattern of similar offenses identified',
      'Compliant with California Fair Chance Act guidelines'
    ]
  },
  '2': {
    adjudicationFocus: 'DUI - Convicted (2017)',
    summary: 'This DUI conviction occurred 9 years ago. The candidate successfully completed probation. While this is a more serious offense, the time elapsed and successful rehabilitation indicate reduced risk.',
    policyAlignment: 'The employer\'s policy considers DUI offenses older than 7 years as non-disqualifying for non-driving positions. This role does not require driving responsibilities.',
    riskAssessment: 'Moderate initial risk, but significantly reduced due to time elapsed and completion of probation. Current risk assessment: Low to Moderate.',
    confidenceScore: 89,
    suggestedOutcome: 'Eligible',
    reasoning: [
      'Offense occurred 9 years ago (2017), exceeding 7-year consideration window',
      'Probation completed successfully with no violations',
      'Position does not involve driving or operating vehicles',
      'No subsequent offenses or pattern of behavior',
      'Meets California healthcare employment standards'
    ]
  },
  '3': {
    adjudicationFocus: 'County Criminal Search - San Diego County',
    summary: 'County search completed with no records found. This indicates a clean criminal history in San Diego County.',
    policyAlignment: 'No issues identified. This result supports the candidate\'s eligibility.',
    riskAssessment: 'No risk identified from this search.',
    confidenceScore: 100,
    suggestedOutcome: 'Eligible',
    reasoning: [
      'Comprehensive county-level search completed',
      'No criminal records found',
      'Search covers required jurisdictions',
      'Compliant with FCRA requirements'
    ]
  },
  '4': {
    adjudicationFocus: 'Employment Verification',
    summary: 'Employment history verified successfully. Previous employer confirmed dates of employment and job title.',
    policyAlignment: 'Employment verification meets employer requirements with no discrepancies.',
    riskAssessment: 'No risk identified. Employment history is accurate and verified.',
    confidenceScore: 100,
    suggestedOutcome: 'Eligible',
    reasoning: [
      'All employment dates verified and accurate',
      'Job titles and responsibilities confirmed',
      'No gaps or inconsistencies in employment history',
      'Former employer provided positive verification'
    ]
  },
  '5': {
    adjudicationFocus: 'Education Verification - Nursing Degree',
    summary: 'Education credentials verified successfully. Nursing degree confirmed from accredited institution.',
    policyAlignment: 'Education verification confirms required credentials for the RN position.',
    riskAssessment: 'No risk identified. Educational credentials are valid and verified.',
    confidenceScore: 100,
    suggestedOutcome: 'Eligible',
    reasoning: [
      'Bachelor of Science in Nursing degree confirmed',
      'Institution is properly accredited',
      'Graduation date verified',
      'License matches educational credentials'
    ]
  }
};

// Search Type AI recommendations (for EA Home page - non-eligible search types)
export const searchTypeRecommendations: Record<string, AIRecommendation> = {
  'employment': {
    adjudicationFocus: 'Employment Verification - On Hold',
    summary: 'Employment verification is currently on hold pending additional documentation. The candidate\'s previous employer has not yet responded to our verification request for dates of employment and job title. This is a standard delay and does not indicate any issues with the candidate\'s background.',
    policyAlignment: 'On Hold. Employment verification is required but pending response from the employer. Case cannot proceed to final decision until verification is complete.',
    riskAssessment: 'Low risk. This is an administrative hold due to third-party response time, not a candidate issue. No adverse information has been identified.',
    confidenceScore: 85,
    suggestedOutcome: 'On Hold',
    reasoning: [
      'Previous employer has not responded to verification request',
      'Multiple attempts to contact employer have been made',
      'No discrepancies or red flags identified in candidate-provided information',
      'Standard processing delay - not indicative of candidate dishonesty',
      'Recommend following up with employer or requesting alternative documentation',
      'May proceed with conditional offer pending final verification'
    ]
  },
  'criminal-county': {
    adjudicationFocus: 'Criminal: County Search - Pending Record',
    summary: 'County criminal search found a pending case in the local jurisdiction. The candidate has an active misdemeanor case for property damage that has not yet been adjudicated. This is currently pending in county court with no conviction on record.',
    policyAlignment: 'Decisional. Pending cases require individualized assessment per company policy and EEOC guidelines. Cannot make final determination until case resolution, but may proceed with conditional consideration.',
    riskAssessment: 'Moderate risk. Pending charge without conviction cannot be used as sole basis for disqualification, but warrants monitoring and individualized review.',
    confidenceScore: 75,
    suggestedOutcome: 'Decisional',
    reasoning: [
      'Active pending case in county superior court',
      'No conviction yet - presumption of innocence applies',
      'EEOC guidance prohibits decisions based solely on arrests',
      'Case status should be monitored through resolution',
      'May require conditional offer pending case outcome',
      'Must comply with Ban the Box and Fair Chance laws'
    ]
  },
  'criminal-federal': {
    adjudicationFocus: 'Criminal: Federal Search - No Records Found',
    summary: 'Federal criminal database search completed with no records found. This comprehensive search covers all federal jurisdictions nationwide.',
    policyAlignment: 'Eligible. No federal criminal records identified that would affect employment eligibility.',
    riskAssessment: 'No risk identified from federal criminal search.',
    confidenceScore: 100,
    suggestedOutcome: 'Eligible',
    reasoning: [
      'Comprehensive federal database search completed',
      'No criminal records found in federal system',
      'Search covers all 94 federal judicial districts',
      'Compliant with FCRA and federal hiring standards'
    ]
  },
  'education': {
    adjudicationFocus: 'Education Verification - Confirmed',
    summary: 'Education credentials verified successfully. Bachelor\'s degree confirmed from State University with graduation date matching candidate-provided information. All educational requirements for the position have been satisfied.',
    policyAlignment: 'Eligible. Education verification confirms required credentials for this position with no discrepancies found.',
    riskAssessment: 'No risk identified. Educational credentials are valid and verified.',
    confidenceScore: 98,
    suggestedOutcome: 'Eligible',
    reasoning: [
      'Bachelor\'s degree confirmed from accredited institution',
      'Graduation date verified and matches resume',
      'Institution is properly accredited',
      'Degree type meets position requirements',
      'No discrepancies in candidate-provided information'
    ]
  }
};