import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { CandidateSummary } from '../components/CandidateSummary';
import { RecordsList } from '../components/RecordsList';
import { RecordDetails } from '../components/RecordDetails';
import { AIAssistant } from '../components/AIAssistant';
import { AdjudicatorActions } from '../components/AdjudicatorActions';
import { getCandidateData, candidatesQueue } from '../data/mockData';
import { ArrowLeft } from 'lucide-react';

export function CandidateReview() {
  const { candidateId } = useParams<{ candidateId: string }>();
  const navigate = useNavigate();
  
  const candidateData = candidateId ? getCandidateData(candidateId) : null;
  const queueItem = candidatesQueue.find(c => c.id === candidateId);

  const [selectedRecordId, setSelectedRecordId] = useState<string>(
    candidateData?.records[0]?.id || ''
  );

  if (!candidateData || !queueItem) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--text-h3)', color: 'var(--foreground)', marginBottom: '16px' }}>
            Candidate not found
          </p>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            style={{ 
              borderRadius: 'var(--radius-button)',
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--text-base)',
              fontWeight: 'var(--font-weight-medium)'
            }}
          >
            Back to Queue
          </button>
        </div>
      </div>
    );
  }

  const selectedRecord = candidateData.records.find(record => record.id === selectedRecordId);

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header
        className="shrink-0 bg-card shadow-[var(--elevation-md)]"
        style={{ borderBottom: '1px solid var(--border-subtle)' }}
      >
        <div className="px-6 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 mb-2 text-primary hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" />
            <span style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--text-base)', fontWeight: 'var(--font-weight-medium)' }}>
              Back to Queue
            </span>
          </button>
          <h1 style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--text-h2)', fontWeight: 'var(--font-weight-medium)' }}>
            Candidate Adjudication Review
          </h1>
        </div>
      </header>

      {/* Main Content — fills the rest of the viewport. min-h-0 lets each
          column manage its own internal scroll. */}
      <div className="flex flex-1 min-h-0">
        {/* Left Panel - Candidate Summary & Records List */}
        <div
          className="w-80 bg-card overflow-y-auto shrink-0"
          style={{ borderRight: '1px solid var(--border-subtle)' }}
        >
          <CandidateSummary candidate={candidateData.candidate} />
          <RecordsList
            records={candidateData.records}
            selectedRecordId={selectedRecordId}
            onSelectRecord={setSelectedRecordId}
          />
        </div>

        {/* Center Panel - Record Details */}
        <div className="flex-1 min-w-0 overflow-y-auto bg-background p-6">
          {selectedRecord && <RecordDetails record={selectedRecord} />}
        </div>

        {/* Right Panel - AI Assistant + Adjudicator Actions.
            Single white column from top to bottom of the content area; both
            children inherit the card background so actions/notes stay inside
            the white surface. */}
        <div
          className="w-96 bg-card overflow-y-auto shrink-0 flex flex-col"
          style={{ borderLeft: '1px solid var(--border-subtle)' }}
        >
          {selectedRecord && (
            <>
              <AIAssistant record={selectedRecord} />
              <AdjudicatorActions />
            </>
          )}
        </div>
      </div>
    </div>
  );
}