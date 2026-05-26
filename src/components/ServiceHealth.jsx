import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, RefreshCw } from 'lucide-react';
import { useServiceHealth } from '../hooks/useRealtime';

const STATUS_CONFIG = {
  healthy: { icon: CheckCircle, color: 'var(--accent3)', label: 'OK', bg: 'rgba(52,211,153,0.08)' },
  degraded: { icon: AlertTriangle, color: 'var(--warn)', label: 'DEGRADED', bg: 'rgba(245,158,11,0.08)' },
  down: { icon: XCircle, color: 'var(--danger)', label: 'DOWN', bg: 'rgba(244,63,94,0.08)' },
};

function StatusDot({ status }) {
  const { color } = STATUS_CONFIG[status] || STATUS_CONFIG.healthy;
  return (
    <span style={{
      width: 8, height: 8, borderRadius: '50%',
      background: color,
      display: 'inline-block',
      boxShadow: `0 0 6px ${color}`,
      animation: status === 'healthy' ? 'none' : 'pulse-glow 1.5s ease infinite',
      flexShrink: 0,
    }} />
  );
}

export default function ServiceHealth() {
  const services = useServiceHealth();
  const healthy = services.filter(s => s.status === 'healthy').length;
  const degraded = services.filter(s => s.status === 'degraded').length;
  const down = services.filter(s => s.status === 'down').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, height: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6 }}>
        {[
          { label: 'Healthy', count: healthy, color: 'var(--accent3)' },
          { label: 'Degraded', count: degraded, color: 'var(--warn)' },
          { label: 'Down', count: down, color: 'var(--danger)' },
        ].map(({ label, count, color }) => (
          <div key={label} style={{
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius)', padding: '8px 10px', textAlign: 'center'
          }}>
            <div style={{ fontSize: 22, fontWeight: 800, color, fontFamily: 'var(--font-mono)' }}>{count}</div>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {services.map((svc) => {
          const cfg = STATUS_CONFIG[svc.status];
          return (
            <div key={svc.name} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 12px',
              background: cfg.bg,
              border: '1px solid var(--border)',
              borderRadius: 8,
              transition: 'all 0.3s',
            }}>
              <StatusDot status={svc.status} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{svc.name}</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  uptime {svc.uptime}
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: cfg.color, fontFamily: 'var(--font-mono)' }}>
                  {svc.latency ? `${svc.latency}ms` : '—'}
                </div>
                <div style={{ fontSize: 9, color: cfg.color, fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>{cfg.label}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
