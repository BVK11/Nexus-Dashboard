import React from 'react';
import { RefreshCw, Shield, Cloud, Code, Activity, Radio } from 'lucide-react';
import { useNewsFeed } from '../hooks/useRealtime';

const TAG_ICONS = {
  Security: Shield,
  Cloud: Cloud,
  DevOps: Code,
  'AI/Dev': Activity,
  Monitoring: Radio,
};

const SEVERITY_STYLES = {
  critical: { bg: 'rgba(244,63,94,0.08)', border: 'rgba(244,63,94,0.3)', dot: 'var(--danger)', label: 'CRITICAL' },
  warn: { bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)', dot: 'var(--warn)', label: 'WARN' },
  info: { bg: 'transparent', border: 'var(--border)', dot: 'var(--text-dim)', label: 'INFO' },
};

export default function NewsFeed() {
  const { news, loading, refresh } = useNewsFeed();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 6 }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 2 }}>
        <button onClick={refresh} disabled={loading} style={{
          background: 'none', border: '1px solid var(--border)', borderRadius: 6,
          color: 'var(--text-muted)', cursor: 'pointer', padding: '3px 8px',
          display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, fontFamily: 'var(--font-mono)',
          transition: 'all 0.2s',
        }}>
          <RefreshCw size={10} style={{ animation: loading ? 'spin 0.8s linear infinite' : 'none' }} />
          REFRESH
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 5 }}>
        {news.map((item, i) => {
          const sev = SEVERITY_STYLES[item.severity];
          const TagIcon = TAG_ICONS[item.tag] || Activity;
          return (
            <div key={item.id} style={{
              padding: '10px 12px',
              background: sev.bg,
              border: `1px solid ${sev.border}`,
              borderRadius: 8,
              animation: 'slide-in 0.3s ease both',
              animationDelay: `${i * 40}ms`,
              cursor: 'pointer',
              transition: 'border-color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-bright)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = sev.border}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <span style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: sev.dot, flexShrink: 0, marginTop: 5,
                  boxShadow: item.severity === 'critical' ? `0 0 6px ${sev.dot}` : 'none',
                  animation: item.severity === 'critical' ? 'pulse-glow 1s ease infinite' : 'none',
                }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', lineHeight: 1.4, marginBottom: 4 }}>
                    {item.title}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <TagIcon size={9} color="var(--text-dim)" />
                    <span style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>{item.tag}</span>
                    <span style={{ fontSize: 10, color: 'var(--text-dim)' }}>·</span>
                    <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{item.source}</span>
                    <span style={{ fontSize: 10, color: 'var(--text-dim)', marginLeft: 'auto' }}>{item.time}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
