import { useState, useEffect, type ReactNode } from 'react';
import { BackgroundRecord } from '../types';
import { aiRecommendations } from '../data/mockData';
import { getMockRecordChatReply } from '../lib/ai/mockRecordChatReply';
import { confidenceColor, confidenceBarStyle } from '../lib/ai/confidenceStyle';
import { CheckCircle, AlertCircle, XCircle, ChevronDown, ChevronUp, Send, Shield, TrendingUp } from 'lucide-react';
import { FALogoSparkle } from './fa-guide/FALogoSparkle';

interface AIAssistantProps {
  record: BackgroundRecord;
}

export function AIAssistant({ record }: AIAssistantProps) {
  const recommendation = aiRecommendations[record.id];
  const [isReasoningExpanded, setIsReasoningExpanded] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [selectedOutcome, setSelectedOutcome] = useState(
    () => recommendation?.suggestedOutcome ?? ''
  );
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'ai'; message: string }>>([]);

  useEffect(() => {
    if (recommendation?.suggestedOutcome) {
      setSelectedOutcome(recommendation.suggestedOutcome);
    }
    setChatMessages([]);
    setChatInput('');
    setIsReasoningExpanded(false);
  }, [record.id, recommendation?.suggestedOutcome]);

  if (!recommendation) return null;

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const userMessage = chatInput.trim();

    setChatMessages((prev) => [...prev, { role: 'user', message: userMessage }]);

    setTimeout(() => {
      const aiResponse = getMockRecordChatReply(userMessage, selectedOutcome);
      setChatMessages((prev) => [...prev, { role: 'ai', message: aiResponse }]);
    }, 500);

    setChatInput('');
  };

  return (
    <div className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <FALogoSparkle className="w-5 h-5" />
        <h2 style={{ 
          fontFamily: 'var(--font-family-roboto)', 
          fontSize: 'var(--text-h4)', 
          fontWeight: 'var(--font-weight-medium)'
        }}>
          AI Decision Support
        </h2>
      </div>

      {/* Adjudication Focus Callout */}
      <div className="bg-primary/10 p-4 mb-4 border-l-4" style={{ 
        borderLeftColor: 'var(--primary)', 
        borderRadius: 'var(--radius)' 
      }}>
        <div className="flex items-start gap-2">
          <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h4 style={{ 
              fontFamily: 'var(--font-family-roboto)', 
              fontSize: 'var(--text-label)', 
              fontWeight: 'var(--font-weight-medium)',
              color: 'var(--primary)',
              marginBottom: '4px'
            }}>
              Adjudicating
            </h4>
            <p style={{ 
              fontFamily: 'var(--font-family-roboto)', 
              fontSize: 'var(--text-base)', 
              fontWeight: 'var(--font-weight-medium)',
              color: 'var(--foreground)'
            }}>
              {recommendation.adjudicationFocus}
            </p>
          </div>
        </div>
      </div>

      {/* AI Summary */}
      <div 
        className="bg-primary/5 p-4 mb-6"
        style={{ borderRadius: 'var(--radius-card)', border: '1px solid var(--border-subtle)' }}
      >
        <div className="flex items-start gap-2 mb-2">
          <FALogoSparkle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <h3 style={{ 
            fontFamily: 'var(--font-family-roboto)', 
            fontSize: 'var(--text-base)', 
            fontWeight: 'var(--font-weight-medium)',
            color: 'var(--primary)'
          }}>
            AI Summary
          </h3>
        </div>
        <p style={{ 
          fontFamily: 'var(--font-family-roboto)', 
          fontSize: 'var(--text-base)', 
          color: 'var(--foreground)',
          lineHeight: '1.5'
        }}>
          {recommendation.summary}
        </p>
      </div>

      {/* AI Recommendations */}
      <div className="mb-6">
        <h3 style={{ 
          fontFamily: 'var(--font-family-roboto)', 
          fontSize: 'var(--text-base)', 
          fontWeight: 'var(--font-weight-medium)',
          marginBottom: '12px'
        }}>
          AI Recommendations
        </h3>

        <div className="space-y-4">
          {/* Policy Alignment */}
          <RecommendationCard 
            title="Policy Alignment"
            content={recommendation.policyAlignment}
            icon={<Shield className="w-4 h-4" />}
          />

          {/* Risk Assessment with Confidence Score */}
          <div 
            className="bg-card p-3"
            style={{ borderRadius: 'var(--radius)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="text-primary">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <h4 style={{ 
                  fontFamily: 'var(--font-family-roboto)', 
                  fontSize: 'var(--text-label)', 
                  fontWeight: 'var(--font-weight-medium)',
                  color: 'var(--foreground)'
                }}>
                  Risk Assessment
                </h4>
              </div>
              <div className="flex items-center gap-1">
                <span
                  style={{
                    fontFamily: 'var(--font-family-roboto)',
                    fontSize: 'var(--text-h4)',
                    fontWeight: 'var(--font-weight-bold)',
                    color: confidenceColor(recommendation.confidenceScore),
                  }}
                >
                  {recommendation.confidenceScore}%
                </span>
              </div>
            </div>
            <p style={{ 
              fontFamily: 'var(--font-family-roboto)', 
              fontSize: 'var(--text-base)', 
              color: 'var(--muted-foreground)',
              lineHeight: '1.5',
              marginBottom: '8px'
            }}>
              {recommendation.riskAssessment}
            </p>
            <div className="mt-2">
              <div className="flex items-center justify-between mb-1">
                <span style={{ 
                  fontFamily: 'var(--font-family-roboto)', 
                  fontSize: 'var(--text-label)', 
                  color: 'var(--muted-foreground)'
                }}>
                  Confidence Score
                </span>
              </div>
              <div className="w-full bg-secondary/30 h-2" style={{ borderRadius: 'var(--radius)' }}>
                <div className="h-2 transition-all" style={confidenceBarStyle(recommendation.confidenceScore)} />
              </div>
            </div>
          </div>

          {/* Suggested Outcome */}
          <div style={{ 
            fontFamily: 'var(--font-family-roboto)', 
            fontSize: 'var(--text-label)', 
            color: 'var(--muted-foreground)',
            marginTop: '16px',
            marginBottom: '8px'
          }}>
            Suggested Outcome
          </div>
          <div className="grid gap-2">
            <OutcomeCard 
              outcome="Eligible" 
              isSelected={selectedOutcome === 'Eligible'}
              isRecommended={recommendation.suggestedOutcome === 'Eligible'}
              onSelect={() => setSelectedOutcome('Eligible')}
            />
            <OutcomeCard 
              outcome="Needs Review" 
              isSelected={selectedOutcome === 'Needs Review'}
              isRecommended={recommendation.suggestedOutcome === 'Needs Review'}
              onSelect={() => setSelectedOutcome('Needs Review')}
            />
            <OutcomeCard 
              outcome="Potential Disqualification" 
              isSelected={selectedOutcome === 'Potential Disqualification'}
              isRecommended={recommendation.suggestedOutcome === 'Potential Disqualification'}
              onSelect={() => setSelectedOutcome('Potential Disqualification')}
            />
          </div>
        </div>
      </div>

      {/* AI Explanation Section */}
      <div 
        className="border border-border mb-6"
        style={{ borderRadius: 'var(--radius-card)' }}
      >
        <button
          onClick={() => setIsReasoningExpanded(!isReasoningExpanded)}
          className="w-full p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
        >
          <span style={{ 
            fontFamily: 'var(--font-family-roboto)', 
            fontSize: 'var(--text-base)', 
            fontWeight: 'var(--font-weight-medium)'
          }}>
            Why this recommendation?
          </span>
          {isReasoningExpanded ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </button>

        {isReasoningExpanded && (
          <div className="p-4 pt-0 border-t border-border">
            <ul className="space-y-2">
              {recommendation.reasoning.map((reason, index) => (
                <li key={index} className="flex gap-2">
                  <CheckCircle className="w-4 h-4 text-[var(--chart-2)] flex-shrink-0 mt-1" />
                  <span style={{ 
                    fontFamily: 'var(--font-family-roboto)', 
                    fontSize: 'var(--text-base)', 
                    color: 'var(--foreground)'
                  }}>
                    {reason}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Chat Input */}
      <div>
        <label style={{ 
          fontFamily: 'var(--font-family-roboto)', 
          fontSize: 'var(--text-label)', 
          color: 'var(--muted-foreground)',
          display: 'block',
          marginBottom: '8px'
        }}>
          Ask AI about this record
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="e.g., Does this violate the employer's policy?"
            className="flex-1 px-3 py-2 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
            style={{ 
              borderRadius: 'var(--radius)',
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--text-base)'
            }}
          />
          <button
            onClick={handleSendMessage}
            className="px-4 py-2 bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            style={{ 
              borderRadius: 'var(--radius-button)',
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--text-base)',
              fontWeight: 'var(--font-weight-medium)'
            }}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chat Messages */}
      {chatMessages.length > 0 && (
        <div className="mt-6">
          <h3 style={{ 
            fontFamily: 'var(--font-family-roboto)', 
            fontSize: 'var(--text-base)', 
            fontWeight: 'var(--font-weight-medium)',
            marginBottom: '12px'
          }}>
            Chat History
          </h3>
          <div className="space-y-4">
            {chatMessages.map((msg, index) => (
              <div key={index} className={`p-3 ${msg.role === 'user' ? 'bg-card' : 'bg-primary/5'}`} style={{ borderRadius: 'var(--radius)' }}>
                <div className="flex items-center gap-2">
                  <div className="text-primary">{msg.role === 'user' ? <Send className="w-4 h-4" /> : <FALogoSparkle className="w-4 h-4" />}</div>
                  <span style={{ 
                    fontFamily: 'var(--font-family-roboto)', 
                    fontSize: 'var(--text-base)', 
                    color: 'var(--foreground)'
                  }}>
                    {msg.message}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function RecommendationCard({ title, content, icon }: { title: string; content: string; icon: ReactNode }) {
  return (
    <div 
      className="bg-card p-3"
      style={{ borderRadius: 'var(--radius)', border: '1px solid var(--border-subtle)' }}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="text-primary">{icon}</div>
        <h4 style={{ 
          fontFamily: 'var(--font-family-roboto)', 
          fontSize: 'var(--text-label)', 
          fontWeight: 'var(--font-weight-medium)',
          color: 'var(--foreground)'
        }}>
          {title}
        </h4>
      </div>
      <p style={{ 
        fontFamily: 'var(--font-family-roboto)', 
        fontSize: 'var(--text-base)', 
        color: 'var(--muted-foreground)',
        lineHeight: '1.5'
      }}>
        {content}
      </p>
    </div>
  );
}

function OutcomeCard({ outcome, isSelected, isRecommended, onSelect }: { outcome: string; isSelected: boolean; isRecommended: boolean; onSelect: () => void }) {
  const getIcon = () => {
    if (outcome === 'Eligible') return <CheckCircle className="w-5 h-5" />;
    if (outcome === 'Needs Review') return <AlertCircle className="w-5 h-5" />;
    return <XCircle className="w-5 h-5" />;
  };

  const getColor = () => {
    if (outcome === 'Eligible') return 'var(--chart-2)';
    if (outcome === 'Needs Review') return 'var(--chart-3)';
    return 'var(--chart-4)';
  };

  return (
    <div 
      className={`p-3 border-2 transition-all ${
        isSelected ? 'bg-primary/5' : 'bg-card'
      }`}
      style={{ 
        borderRadius: 'var(--radius)',
        borderColor: isSelected ? 'var(--primary)' : 'var(--border-subtle)',
        cursor: 'pointer'
      }}
      onClick={onSelect}
    >
      <div className="flex items-center gap-2">
        <div style={{ color: getColor() }}>
          {getIcon()}
        </div>
        <span style={{ 
          fontFamily: 'var(--font-family-roboto)', 
          fontSize: 'var(--text-base)', 
          fontWeight: isSelected ? 'var(--font-weight-medium)' : 'var(--font-weight-normal)',
          color: 'var(--foreground)'
        }}>
          {outcome}
        </span>
        {isRecommended && (
          <span 
            className="ml-auto px-2 py-0.5 bg-primary text-primary-foreground"
            style={{ 
              borderRadius: 'var(--radius)',
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--text-label)',
              fontWeight: 'var(--font-weight-medium)'
            }}
          >
            Recommended
          </span>
        )}
      </div>
    </div>
  );
}