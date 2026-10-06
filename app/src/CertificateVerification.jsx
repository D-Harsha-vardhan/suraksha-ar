import React from 'react';
import { CheckCircle, ShieldCheck, Calendar, Award, User, Hash } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';

const CertificateVerification = () => {
  const { id } = useParams();

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', paddingTop: '32px' }}>
      <div className="card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '8px', background: 'var(--success)' }}></div>
        
        <ShieldCheck size={64} color="var(--success)" style={{ margin: '24px auto' }} />
        
        <h1 style={{ fontSize: '1.8rem', margin: '0 0 8px 0', color: 'var(--success)' }}>VALID CERTIFICATE</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>This training credential has been verified.</p>
        
        <div style={{ background: 'var(--bg-main)', borderRadius: '12px', padding: '24px', textAlign: 'left', marginBottom: '32px' }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <li style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ padding: '12px', background: '#FFF', borderRadius: '8px' }}>
                <Hash size={20} color="var(--primary)" />
              </div>
              <div>
                <p className="text-small" style={{ marginBottom: '2px' }}>Certificate ID</p>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{id || 'JHAR-2026-F89A'}</h3>
              </div>
            </li>

            <li style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ padding: '12px', background: '#FFF', borderRadius: '8px' }}>
                <User size={20} color="var(--primary)" />
              </div>
              <div>
                <p className="text-small" style={{ marginBottom: '2px' }}>Worker Name</p>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Demo Worker</h3>
              </div>
            </li>

            <li style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ padding: '12px', background: '#FFF', borderRadius: '8px' }}>
                <Award size={20} color="var(--primary)" />
              </div>
              <div>
                <p className="text-small" style={{ marginBottom: '2px' }}>Module</p>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Fire & Explosion Response</h3>
                <p className="text-small" style={{ color: 'var(--success)', fontWeight: 500, marginTop: '2px' }}>Score: 86%</p>
              </div>
            </li>

            <li style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ padding: '12px', background: '#FFF', borderRadius: '8px' }}>
                <Calendar size={20} color="var(--primary)" />
              </div>
              <div>
                <p className="text-small" style={{ marginBottom: '2px' }}>Completed On</p>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>29 Sep 2026</h3>
              </div>
            </li>
          </ul>
        </div>

        <Link to="/" className="btn btn-secondary btn-full">
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default CertificateVerification;
