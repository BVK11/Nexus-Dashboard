import React from 'react';

export default function Panel({ title, icon: Icon, children, accent, badge, style: extraStyle }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--bg1)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      ...extraStyle,
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 14px',
        borderBottom: '1px solid var(--border)',
        flexShrink: 0,
        background: 'var(--bg2)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          {Icon && (
            <div style={{
              width: 22, height: 22, borderRadius: 5,
              background: accent ? `${accent}18` : 'rgba(56,189,248,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon size={12} color={accent || 'var(--accent)'} />
            </div>
          )}
          <span style={{
            fontSize: 11, fontWeight: 700, color: 'var(--text)',
            letterSpacing: '0.1em', textTransform: 'uppercase',
            fontFamily: 'var(--font-mono)',
          }}>{title}</span>
          {badge !== undefined && (
            <span style={{
              fontSize: 9, fontWeight: 700, color: '#000',
              background: accent || 'var(--accent)',
              borderRadius: 20, padding: '1px 5px',
              fontFamily: 'var(--font-mono)',
            }}>{badge}</span>
          )}
        </div>
        <div style={{ width: 4, height: 4, borderRadius: '50%', background: accent || 'var(--accent)', opacity: 0.5 }} />
      </div>
      <div style={{ flex: 1, overflow: 'hidden', padding: '12px', display: 'flex', flexDirection: 'column' }}>
        {children}
      </div>
    </div>
  );
}
