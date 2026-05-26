import React from 'react';
import { Terminal, Bell, Settings, Wifi, Shield, ChevronRight } from 'lucide-react';
import { useClock } from '../hooks/useRealtime';

export default function Header({ activeAlerts = 2 }) {
  const now = useClock();
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-US', { hour12: false });

  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      height: 56,
      background: 'var(--bg1)',
      borderBottom: '1px solid var(--border)',
      flexShrink: 0,
      position: 'relative',
      zIndex: 10,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 12px rgba(56,189,248,0.3)',
        }}>
          <Terminal size={16} color="#000" strokeWidth={2.5} />
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.15em', color: 'var(--text)', lineHeight: 1 }}>NEXUS</div>
          <div style={{ fontSize: 8, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', letterSpacing: '0.2em' }}>AI OPS DASHBOARD</div>
        </div>
      </div>

      {/* Status bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.2)', borderRadius: 20 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent3)', boxShadow: '0 0 6px var(--accent3)', display: 'inline-block' }} />
          <span style={{ fontSize: 10, color: 'var(--accent3)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>SYSTEMS LIVE</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Shield size={12} color={activeAlerts > 0 ? 'var(--warn)' : 'var(--text-dim)'} />
          <span style={{ fontSize: 11, color: activeAlerts > 0 ? 'var(--warn)' : 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
            {activeAlerts} ALERT{activeAlerts !== 1 ? 'S' : ''}
          </span>
        </div>
      </div>

      {/* Right: clock + user */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 16, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--accent)', lineHeight: 1, letterSpacing: '0.05em' }}>{timeStr}</div>
          <div style={{ fontSize: 9, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>{dateStr}</div>
        </div>
        <div style={{ width: 1, height: 28, background: 'var(--border)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'linear-gradient(135deg, #334155, #1e293b)',
            border: '1px solid var(--border)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 13, fontWeight: 700, color: 'var(--accent)',
          }}>A</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>Admin</div>
            <div style={{ fontSize: 9, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>IT ENGINEER</div>
          </div>
        </div>
      </div>
    </header>
  );
}
