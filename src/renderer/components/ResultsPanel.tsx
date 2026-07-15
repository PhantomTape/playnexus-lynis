import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel fortress-glass-panel">
        <h2 className="panel-title security-text">Audit Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🛡️</div>
          <h3>Ready to Audit</h3>
          <p>Configure and start a Lynis security audit to see results here.</p>
        </div>
      </div>
    );
  }

  const formatDuration = (ms?: number) => {
    if (!ms) return 'N/A';
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    return minutes > 0 ? `${minutes}m ${seconds % 60}s` : `${seconds}s`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#00ff00';
    if (score >= 60) return '#ffaa00';
    return '#ff4444';
  };

  return (
    <div className="results-panel fortress-glass-panel">
      <h2 className="panel-title security-text">Audit Results</h2>
      
      <div className="audit-summary">
        <div className="score-display">
          <div className="score-label">Hardening Index</div>
          <div className="score-value" style={{ color: getScoreColor(result.score || 0) }}>
            {result.score || 0}
          </div>
          <div className="score-max">/ 100</div>
        </div>
        <div className="summary-stats">
          <div className="stat-item">
            <span className="stat-label">Status:</span>
            <span className={`stat-value status-${result.status}`}>{result.status}</span>
          </div>
          {result.duration && (
            <div className="stat-item">
              <span className="stat-label">Duration:</span>
              <span className="stat-value">{formatDuration(result.duration)}</span>
            </div>
          )}
          {result.tests && (
            <div className="stat-item">
              <span className="stat-label">Tests:</span>
              <span className="stat-value">{result.tests.length}</span>
            </div>
          )}
          {result.warnings && (
            <div className="stat-item">
              <span className="stat-label">Warnings:</span>
              <span className="stat-value warning-count">{result.warnings.length}</span>
            </div>
          )}
          {result.suggestions && (
            <div className="stat-item">
              <span className="stat-label">Suggestions:</span>
              <span className="stat-value suggestion-count">{result.suggestions.length}</span>
            </div>
          )}
        </div>
      </div>

      <div className="results-content">
        {result.warnings && result.warnings.length > 0 && (
          <div className="warnings-section">
            <h3 className="section-title">⚠️ Security Warnings</h3>
            <div className="warnings-list">
              {result.warnings.map((warning: any, index: number) => (
                <div key={index} className={`warning-card severity-${warning.severity}`}>
                  <div className="warning-header">
                    <div className="warning-test">{warning.test}</div>
                    <div className={`severity-badge severity-${warning.severity}`}>
                      {warning.severity}
                    </div>
                  </div>
                  <div className="warning-message">{warning.message}</div>
                  {warning.solution && (
                    <div className="warning-solution">
                      <strong>Solution:</strong> {warning.solution}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {result.suggestions && result.suggestions.length > 0 && (
          <div className="suggestions-section">
            <h3 className="section-title">💡 Suggestions</h3>
            <div className="suggestions-list">
              {result.suggestions.map((suggestion: any, index: number) => (
                <div key={index} className={`suggestion-card priority-${suggestion.priority}`}>
                  <div className="suggestion-header">
                    <div className="suggestion-test">{suggestion.test}</div>
                    <div className={`priority-badge priority-${suggestion.priority}`}>
                      {suggestion.priority}
                    </div>
                  </div>
                  <div className="suggestion-message">{suggestion.message}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {result.tests && result.tests.length > 0 && (
          <div className="tests-section">
            <h3 className="section-title">📋 Test Results</h3>
            <div className="tests-list">
              {result.tests.map((test: any, index: number) => (
                <div key={index} className={`test-card status-${test.status}`}>
                  <div className="test-header">
                    <div className="test-name">{test.name}</div>
                    <div className={`test-status status-${test.status}`}>
                      {test.status}
                    </div>
                  </div>
                  {test.score !== undefined && (
                    <div className="test-score">Score: {test.score}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {(!result.warnings || result.warnings.length === 0) && 
         (!result.suggestions || result.suggestions.length === 0) && 
         (!result.tests || result.tests.length === 0) && (
          <div className="empty-state">
            <div className="empty-icon">✅</div>
            <h3>Audit Complete</h3>
            <p>No issues found in the audit results.</p>
          </div>
        )}
      </div>
    </div>
  );
};
