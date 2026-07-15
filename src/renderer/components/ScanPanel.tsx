import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('system');
  const [profile, setProfile] = useState('');
  const [reportFile, setReportFile] = useState('');
  const [quick, setQuick] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [verbose, setVerbose] = useState(false);
  const [noColors, setNoColors] = useState(false);
  const [noLog, setNoLog] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        profile: profile || undefined,
        reportFile: reportFile || undefined,
        quick,
        quiet,
        verbose,
        noColors,
        noLog
      });
    }
  };

  return (
    <div className="scan-panel fortress-glass-panel">
      <h2 className="panel-title security-text">Lynis Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target</label>
          <input 
            type="text" 
            value={target} 
            onChange={(e) => setTarget(e.target.value)} 
            placeholder="system" 
            className="fortress-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Profile (optional)</label>
          <input 
            type="text" 
            value={profile} 
            onChange={(e) => setProfile(e.target.value)} 
            placeholder="/path/to/profile" 
            className="fortress-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Report File (optional)</label>
          <input 
            type="text" 
            value={reportFile} 
            onChange={(e) => setReportFile(e.target.value)} 
            placeholder="/path/to/report.txt" 
            className="fortress-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={quick} 
              onChange={(e) => setQuick(e.target.checked)} 
              disabled={isScanning} 
              className="fortress-checkbox" 
            />
            <span>Quick Mode</span>
          </label>
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={quiet} 
              onChange={(e) => setQuiet(e.target.checked)} 
              disabled={isScanning} 
              className="fortress-checkbox" 
            />
            <span>Quiet Mode</span>
          </label>
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={verbose} 
              onChange={(e) => setVerbose(e.target.checked)} 
              disabled={isScanning} 
              className="fortress-checkbox" 
            />
            <span>Verbose Output</span>
          </label>
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={noColors} 
              onChange={(e) => setNoColors(e.target.checked)} 
              disabled={isScanning} 
              className="fortress-checkbox" 
            />
            <span>No Colors</span>
          </label>
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={noLog} 
              onChange={(e) => setNoLog(e.target.checked)} 
              disabled={isScanning} 
              className="fortress-checkbox" 
            />
            <span>No Log</span>
          </label>
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button 
          type="submit" 
          className={`scan-button ${isScanning ? 'pulsing' : ''}`}
        >
          {isScanning ? 'Stop Audit' : 'Start Lynis Audit'}
        </button>
      </form>
    </div>
  );
};
