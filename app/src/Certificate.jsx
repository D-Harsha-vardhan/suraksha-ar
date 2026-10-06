import React from 'react';
import { Award, Download, CheckCircle, QrCode, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Certificate = () => {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', margin: '0 0 8px 0' }}>Training Certification</h1>
          <p style={{ margin: 0 }}>View and manage your official safety credentials.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-secondary">
            <QrCode size={18} /> VERIFY QR
          </button>
          <button className="btn btn-primary">
            <Download size={18} /> DOWNLOAD PDF
          </button>
        </div>
      </div>

      <div style={{ 
        background: '#FFF', 
        border: '1px solid var(--border-light)', 
        borderRadius: '16px', 
        padding: '48px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.05)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Certificate Decorative Border */}
        <div style={{ position: 'absolute', top: 16, left: 16, right: 16, bottom: 16, border: '2px solid var(--primary)', borderRadius: '8px', opacity: 0.1, pointerEvents: 'none' }}></div>
        
        <div style={{ textAlign: 'center', marginBottom: '48px', position: 'relative', zIndex: 1 }}>
          <ShieldCheck size={64} color="var(--primary)" style={{ marginBottom: '16px' }} />
          <h2 style={{ fontSize: '1.2rem', color: 'var(--neutral)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>Jharkhand Mining & Manufacturing</h2>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--primary)', fontFamily: 'serif', margin: '0 0 24px 0' }}>Certificate of Completion</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>This is to certify that</p>
          <h2 style={{ fontSize: '2.5rem', margin: '16px 0', borderBottom: '1px solid var(--border-light)', display: 'inline-block', paddingBottom: '8px', minWidth: '400px' }}>Demo Worker</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>has successfully completed the interactive AR safety module:</p>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginTop: '16px' }}>Fire & Explosion Response</h3>
        </div>

        <div className="grid grid-4" style={{ textAlign: 'center', marginBottom: '48px', background: 'var(--bg-main)', padding: '24px', borderRadius: '8px' }}>
          <div>
            <p className="text-small" style={{ marginBottom: '4px' }}>Score Achieved</p>
            <h3 style={{ margin: 0, color: 'var(--success)' }}>86%</h3>
          </div>
          <div>
            <p className="text-small" style={{ marginBottom: '4px' }}>Date Completed</p>
            <h3 style={{ margin: 0 }}>29 Sep 2026</h3>
          </div>
          <div>
            <p className="text-small" style={{ marginBottom: '4px' }}>Certificate ID</p>
            <h3 style={{ margin: 0 }}>JHAR-2026-F89A</h3>
          </div>
          <div>
            <p className="text-small" style={{ marginBottom: '4px' }}>Status</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: 'var(--success)' }}>
              <CheckCircle size={18} />
              <h3 style={{ margin: 0, color: 'inherit' }}>VERIFIED</h3>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '0 48px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: '100px', height: '100px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
              <QrCode size={64} color="var(--neutral)" />
            </div>
            <p className="text-small" style={{ marginTop: '8px' }}>Scan to Verify</p>
          </div>
          
          <div style={{ textAlign: 'center', width: '200px' }}>
            <div style={{ borderBottom: '1px solid var(--text-main)', marginBottom: '8px', paddingBottom: '8px' }}>
              <span style={{ fontFamily: 'cursive', fontSize: '1.5rem' }}>Director of Safety</span>
            </div>
            <p className="text-small">Authorized Signature</p>
          </div>
        </div>
      </div>
      
      <div style={{ marginTop: '32px', textAlign: 'center' }}>
        <Link to="/" className="btn btn-secondary">
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Certificate;
