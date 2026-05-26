import React from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { Cpu, MemoryStick, HardDrive, Wifi, Thermometer, Activity } from 'lucide-react';
import { useSystemMetrics } from '../hooks/useRealtime';

function GaugeRing({ value, color, size = 64 }) {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const filled = (value / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={5} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth={5}
        strokeDasharray={`${filled} ${circ - filled}`}
        strokeLinecap="round"
        style={{ transition: 'stroke-dasharray 0.8s cubic-bezier(0.4,0,0.2,1)', filter: `drop-shadow(0 0 4px ${color})` }}
      />
    </svg>
  );
}

function MetricCard({ icon: Icon, label, value, unit, color, subtitle }) {
  const isHigh = value > 80;
  const isMed = value > 60;
  const c = isHigh ? 'var(--danger)' : isMed ? 'var(--warn)' : color;
  return (
    <div style={{
      background: 'var(--bg2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '14px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      transition: 'border-color 0.3s',
      borderColor: isHigh ? 'rgba(244,63,94,0.3)' : isMed ? 'rgba(245,158,11,0.2)' : 'var(--border)',
    }}>
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <GaugeRing value={value} color={c} />
        <div style={{
          position: 'absolute', inset: 0, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={16} color={c} />
        </div>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{label}</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: c, lineHeight: 1.1, fontFamily: 'var(--font-mono)' }}>
          {value}<span style={{ fontSize: 12, fontWeight: 400, color: 'var(--text-muted)' }}>{unit}</span>
        </div>
        {subtitle && <div style={{ fontSize: 10, color: 'var(--text-dim)', marginTop: 2 }}>{subtitle}</div>}
      </div>
    </div>
  );
}

export default function SystemMetrics() {
  const m = useSystemMetrics();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <MetricCard icon={Cpu} label="CPU" value={m.cpu} unit="%" color="var(--accent)" subtitle={`${m.processes} processes`} />
        <MetricCard icon={MemoryStick} label="Memory" value={m.memory} unit="%" color="var(--accent2)" subtitle="16 GB total" />
        <MetricCard icon={HardDrive} label="Disk" value={m.disk} unit="%" color="var(--accent3)" subtitle="2 TB volume" />
        <MetricCard icon={Thermometer} label="Temp" value={m.temp} unit="°C" color="#fb923c" subtitle="Avg across nodes" />
      </div>
      <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '12px', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>CPU / MEM trend</span>
          <div style={{ display: 'flex', gap: 10 }}>
            {[['var(--accent)', 'CPU'], ['var(--accent2)', 'MEM']].map(([c, l]) => (
              <span key={l} style={{ fontSize: 10, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 8, height: 2, background: c, display: 'inline-block', borderRadius: 1 }} />{l}
              </span>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={80}>
          <AreaChart data={m.history}>
            <defs>
              <linearGradient id="gc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gm" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent2)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--accent2)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="cpu" stroke="var(--accent)" strokeWidth={1.5} fill="url(#gc)" dot={false} />
            <Area type="monotone" dataKey="mem" stroke="var(--accent2)" strokeWidth={1.5} fill="url(#gm)" dot={false} />
            <Tooltip contentStyle={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 11, fontFamily: 'var(--font-mono)' }} itemStyle={{ color: 'var(--text)' }} labelStyle={{ display: 'none' }} formatter={(v) => [`${v.toFixed(1)}%`]} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
          { label: '↓ Net In', value: `${m.network.in} MB/s`, color: 'var(--accent3)' },
          { label: '↑ Net Out', value: `${m.network.out} MB/s`, color: 'var(--accent)' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '10px 14px' }}>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color, fontFamily: 'var(--font-mono)', marginTop: 2 }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
