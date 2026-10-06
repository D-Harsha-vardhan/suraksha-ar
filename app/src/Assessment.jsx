import React from 'react';
import { CheckCircle2, AlertTriangle, FileCheck, RotateCcw, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const Assessment = ({ moduleType, stats, onRetry }) => {
  const mistakes = stats?.mistakes || 0;
  const total = 7;
  const correct = Math.max(0, total - mistakes);
  
  // Calculate score based on correct steps vs mistakes
  const rawScore = Math.round((correct / total) * 100);
  const score = rawScore > 100 ? 100 : rawScore;
  
  const isPass = score >= 80;
  const time = "03:42"; // Mocked time

  return (
    <div className="card" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'inline-flex', padding: '16px', background: isPass ? 'var(--success-bg)' : 'var(--danger-bg)', borderRadius: '50%', marginBottom: '16px' }}>
          {isPass ? <FileCheck size={48} color="var(--success)" /> : <AlertTriangle size={48} color="var(--danger)" />}
        </div>
        <h1 style={{ fontSize: '2rem', margin: '0 0 8px 0' }}>SAFETY ASSESSMENT</h1>
        <p style={{ fontSize: '1.1rem' }}>Module: {moduleType === 'fire' ? 'Fire & Explosion Response' : 'General Safety'}</p>
      </div>

      <div className="grid grid-4" style={{ marginBottom: '32px', textAlign: 'left' }}>
        <div style={{ background: 'var(--bg-main)', padding: '16px', borderRadius: '8px' }}>
          <p className="text-small" style={{ marginBottom: '4px' }}>Score</p>
          <h2 style={{ margin: 0, color: isPass ? 'var(--success)' : 'var(--danger)' }}>{score}%</h2>
        </div>
        <div style={{ background: 'var(--bg-main)', padding: '16px', borderRadius: '8px' }}>
          <p className="text-small" style={{ marginBottom: '4px' }}>Actions</p>
          <h2 style={{ margin: 0 }}>{correct} / {total}</h2>
        </div>
        <div style={{ background: 'var(--bg-main)', padding: '16px', borderRadius: '8px' }}>
          <p className="text-small" style={{ marginBottom: '4px' }}>Time</p>
          <h2 style={{ margin: 0 }}>{time}</h2>
        </div>
        <div style={{ background: 'var(--bg-main)', padding: '16px', borderRadius: '8px' }}>
          <p className="text-small" style={{ marginBottom: '4px' }}>Status</p>
          <h2 style={{ margin: 0, color: isPass ? 'var(--success)' : 'var(--danger)' }}>{isPass ? 'PASSED' : 'FAILED'}</h2>
        </div>
      </div>

      <div style={{ background: 'var(--bg-main)', padding: '24px', borderRadius: '8px', textAlign: 'left', marginBottom: '32px' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Performance Review</h3>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <CheckCircle2 color="var(--success)" size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <p style={{ margin: '0 0 4px 0', fontWeight: 500, color: 'var(--text-main)' }}>Hazard Identified</p>
              <p className="text-small">Properly located and identified the fire source.</p>
            </div>
          </li>
          {mistakes > 0 && (
            <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <AlertTriangle color="var(--danger)" size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <p style={{ margin: '0 0 4px 0', fontWeight: 500, color: 'var(--text-main)' }}>Equipment Selection</p>
                <p className="text-small">You made {mistakes} incorrect equipment selection(s) during the exercise.</p>
              </div>
            </li>
          )}
          <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <CheckCircle2 color="var(--success)" size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <p style={{ margin: '0 0 4px 0', fontWeight: 500, color: 'var(--text-main)' }}>Evacuation Protocol</p>
              <p className="text-small">Successfully located the emergency exit and evacuated.</p>
            </div>
          </li>
        </ul>
      </div>

      <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
        {isPass ? (
          <>
            <button className="btn btn-secondary" onClick={onRetry} style={{ padding: '0 24px' }}>
              <RotateCcw size={18} /> RETAKE MODULE
            </button>
            <Link to="/certificate" className="btn btn-primary" style={{ padding: '0 24px' }}>
              <Award size={18} /> VIEW CERTIFICATE
            </Link>
          </>
        ) : (
          <button className="btn btn-primary" onClick={onRetry} style={{ padding: '0 24px' }}>
            <RotateCcw size={18} /> TRY AGAIN
          </button>
        )}
      </div>
    </div>
  );
};

export default Assessment;
