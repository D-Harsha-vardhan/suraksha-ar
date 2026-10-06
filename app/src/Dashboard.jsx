import React from 'react';
import { Users, AlertTriangle, FileCheck, TrendingUp, Play, Flame, Wind, HardHat, Clock, BarChart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <header style={{ marginBottom: '32px' }}>
        <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.85rem', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>Good morning / Welcome back</p>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Safety Training Command Center</h1>
        <p style={{ fontSize: '1.05rem' }}>Monitor workforce training, certification and safety readiness.</p>
      </header>

      {/* KPI Section */}
      <div className="grid grid-4" style={{ marginBottom: '48px' }}>
        <div className="card">
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ padding: '8px', background: 'var(--bg-main)', borderRadius: '8px' }}>
                <Users color="var(--primary)" size={20} />
              </div>
              <h3 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--neutral)', fontWeight: 500 }}>ACTIVE TRAINEES</h3>
            </div>
          </div>
          <h2 style={{ fontSize: '2rem', margin: '0 0 8px 0' }}>1,248</h2>
          <p className="text-small" style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TrendingUp size={14} /> +12% this month
          </p>
        </div>
        
        <div className="card">
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ padding: '8px', background: 'var(--bg-main)', borderRadius: '8px' }}>
                <FileCheck color="var(--success)" size={20} />
              </div>
              <h3 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--neutral)', fontWeight: 500 }}>CERTIFIED</h3>
            </div>
          </div>
          <h2 style={{ fontSize: '2rem', margin: '0 0 8px 0' }}>892</h2>
          <p className="text-small" style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TrendingUp size={14} /> +8% this month
          </p>
        </div>

        <div className="card">
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ padding: '8px', background: 'var(--bg-main)', borderRadius: '8px' }}>
                <BarChart color="var(--primary)" size={20} />
              </div>
              <h3 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--neutral)', fontWeight: 500 }}>TRAINING COMPLETION</h3>
            </div>
          </div>
          <h2 style={{ fontSize: '2rem', margin: '0 0 8px 0' }}>71%</h2>
          <p className="text-small">Across active workforce</p>
        </div>

        <div className="card">
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ padding: '8px', background: 'var(--danger-bg)', borderRadius: '8px' }}>
                <AlertTriangle color="var(--danger)" size={20} />
              </div>
              <h3 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--neutral)', fontWeight: 500 }}>CRITICAL INCIDENTS</h3>
            </div>
          </div>
          <h2 style={{ fontSize: '2rem', margin: '0 0 8px 0' }}>0</h2>
          <p className="text-small">Last 30 days</p>
        </div>
      </div>

      {/* Modules Section */}
      <header style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Safety Training Modules</h2>
        <p>Complete interactive AR simulations designed for industrial environments.</p>
      </header>

      <div className="grid grid-3">
        {/* Module 1 */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
            <div style={{ padding: '12px', background: 'var(--danger-bg)', borderRadius: '12px', height: 'fit-content' }}>
              <Flame color="var(--danger)" size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', margin: '0 0 4px 0' }}>Fire & Explosion Response</h3>
              <span className="badge badge-success">Available</span>
            </div>
          </div>
          
          <p style={{ fontSize: '0.9rem', marginBottom: '24px', flex: 1 }}>
            Emergency fire recognition, extinguisher operation and safe evacuation.
          </p>

          <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={16} color="var(--neutral)" />
              <span className="text-small">8 min</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BarChart size={16} color="var(--neutral)" />
              <span className="text-small">Intermediate</span>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <div className="flex-between" style={{ marginBottom: '8px' }}>
              <span className="text-small" style={{ fontWeight: 500 }}>Progress</span>
              <span className="text-small" style={{ fontWeight: 600 }}>68%</span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'var(--border-light)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: '68%', height: '100%', background: 'var(--primary)' }}></div>
            </div>
          </div>

          <Link to="/training?module=fire" className="btn btn-primary btn-full">
            START TRAINING
          </Link>
        </div>

        {/* Module 2 */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
            <div style={{ padding: '12px', background: 'var(--warning-bg)', borderRadius: '12px', height: 'fit-content' }}>
              <Wind color="var(--warning)" size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', margin: '0 0 4px 0' }}>Gas Leak & Confined Space</h3>
              <span className="badge badge-success">Available</span>
            </div>
          </div>
          
          <p style={{ fontSize: '0.9rem', marginBottom: '24px', flex: 1 }}>
            Hazard recognition, PPE selection and buddy-system procedures.
          </p>

          <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={16} color="var(--neutral)" />
              <span className="text-small">10 min</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BarChart size={16} color="var(--neutral)" />
              <span className="text-small">Advanced</span>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <div className="flex-between" style={{ marginBottom: '8px' }}>
              <span className="text-small" style={{ fontWeight: 500 }}>Progress</span>
              <span className="text-small" style={{ fontWeight: 600 }}>42%</span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'var(--border-light)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: '42%', height: '100%', background: 'var(--primary)' }}></div>
            </div>
          </div>

          <Link to="/training?module=gas" className="btn btn-secondary btn-full">
            START TRAINING
          </Link>
        </div>

        {/* Module 3 */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
            <div style={{ padding: '12px', background: '#DBEAFE', borderRadius: '12px', height: 'fit-content' }}>
              <HardHat color="#2563EB" size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', margin: '0 0 4px 0' }}>Machinery & General PPE</h3>
              <span className="badge badge-success">Available</span>
            </div>
          </div>
          
          <p style={{ fontSize: '0.9rem', marginBottom: '24px', flex: 1 }}>
            Machine-area safety, PPE selection and restricted-zone awareness.
          </p>

          <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={16} color="var(--neutral)" />
              <span className="text-small">7 min</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BarChart size={16} color="var(--neutral)" />
              <span className="text-small">Beginner</span>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <div className="flex-between" style={{ marginBottom: '8px' }}>
              <span className="text-small" style={{ fontWeight: 500 }}>Progress</span>
              <span className="text-small" style={{ fontWeight: 600 }}>25%</span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'var(--border-light)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: '25%', height: '100%', background: 'var(--primary)' }}></div>
            </div>
          </div>

          <Link to="/training?module=ppe" className="btn btn-secondary btn-full">
            START TRAINING
          </Link>
        </div>
      </div>
      
      {/* Disclaimer / Demo note */}
      <div style={{ marginTop: '48px', padding: '16px', textAlign: 'center', borderTop: '1px solid var(--border-light)' }}>
        <p className="text-small">Data shown is local demo data for SIH26041 evaluation purposes.</p>
      </div>
    </div>
  );
};

export default Dashboard;
