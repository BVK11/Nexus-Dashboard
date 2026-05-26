import React, { useState } from 'react';
import { Plus, ChevronRight, Check, Clock, Circle } from 'lucide-react';
import { useTasks } from '../hooks/useRealtime';

const PRIORITY_CONFIG = {
  critical: { color: 'var(--danger)', bg: 'rgba(244,63,94,0.1)', label: 'CRIT' },
  high: { color: 'var(--warn)', bg: 'rgba(245,158,11,0.1)', label: 'HIGH' },
  medium: { color: 'var(--accent)', bg: 'rgba(56,189,248,0.1)', label: 'MED' },
  low: { color: 'var(--text-dim)', bg: 'rgba(61,80,104,0.2)', label: 'LOW' },
};

const STATUS_ICONS = {
  pending: Circle,
  'in-progress': Clock,
  done: Check,
};

export default function TaskBoard() {
  const { tasks, updateStatus, addTask } = useTasks();
  const [input, setInput] = useState('');
  const [prio, setPrio] = useState('medium');
  const [adding, setAdding] = useState(false);

  const handleAdd = () => {
    if (input.trim()) {
      addTask(input.trim(), prio);
      setInput('');
      setAdding(false);
    }
  };

  const cycle = (task) => {
    const order = ['pending', 'in-progress', 'done'];
    const next = order[(order.indexOf(task.status) + 1) % order.length];
    updateStatus(task.id, next);
  };

  const pending = tasks.filter(t => t.status === 'pending');
  const inprog = tasks.filter(t => t.status === 'in-progress');
  const done = tasks.filter(t => t.status === 'done');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 8 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6 }}>
        {[
          { label: 'Pending', count: pending.length, color: 'var(--text-muted)' },
          { label: 'In Progress', count: inprog.length, color: 'var(--warn)' },
          { label: 'Done', count: done.length, color: 'var(--accent3)' },
        ].map(({ label, count, color }) => (
          <div key={label} style={{
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '6px 10px', textAlign: 'center'
          }}>
            <div style={{ fontSize: 18, fontWeight: 800, color, fontFamily: 'var(--font-mono)' }}>{count}</div>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {tasks.map((task, i) => {
          const pc = PRIORITY_CONFIG[task.priority];
          const StatusIcon = STATUS_ICONS[task.status];
          const isDone = task.status === 'done';
          return (
            <div key={task.id} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 10px',
              background: 'var(--bg2)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              opacity: isDone ? 0.5 : 1,
              transition: 'all 0.2s',
              animation: 'slide-in 0.3s ease both',
              animationDelay: `${i * 30}ms`,
              cursor: 'pointer',
            }}
              onClick={() => cycle(task)}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-bright)'; e.currentTarget.style.background = 'var(--bg3)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--bg2)'; }}
            >
              <StatusIcon size={14} color={isDone ? 'var(--accent3)' : task.status === 'in-progress' ? 'var(--warn)' : 'var(--text-dim)'} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 12, fontWeight: 500, color: isDone ? 'var(--text-dim)' : 'var(--text)',
                  textDecoration: isDone ? 'line-through' : 'none',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  {task.title}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>due {task.due}</div>
              </div>
              <span style={{
                fontSize: 9, fontWeight: 700, color: pc.color,
                background: pc.bg, borderRadius: 4, padding: '2px 5px',
                fontFamily: 'var(--font-mono)', letterSpacing: '0.05em', flexShrink: 0,
              }}>{pc.label}</span>
            </div>
          );
        })}
      </div>

      {adding ? (
        <div style={{ display: 'flex', gap: 6 }}>
          <input
            autoFocus
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            placeholder="Task description..."
            style={{
              flex: 1, background: 'var(--bg2)', border: '1px solid var(--border-bright)',
              borderRadius: 8, padding: '7px 10px', color: 'var(--text)', fontSize: 12,
              fontFamily: 'var(--font-ui)', outline: 'none',
            }}
          />
          <select value={prio} onChange={e => setPrio(e.target.value)} style={{
            background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8,
            color: 'var(--text)', fontSize: 11, padding: '0 6px', fontFamily: 'var(--font-mono)', cursor: 'pointer',
          }}>
            <option value="critical">CRIT</option>
            <option value="high">HIGH</option>
            <option value="medium">MED</option>
            <option value="low">LOW</option>
          </select>
          <button onClick={handleAdd} style={{
            background: 'var(--accent)', border: 'none', borderRadius: 8,
            color: '#000', fontWeight: 700, padding: '0 12px', cursor: 'pointer', fontSize: 12,
          }}>ADD</button>
        </div>
      ) : (
        <button onClick={() => setAdding(true)} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          background: 'transparent', border: '1px dashed var(--border)',
          borderRadius: 8, color: 'var(--text-muted)', padding: '7px',
          cursor: 'pointer', fontSize: 11, fontFamily: 'var(--font-mono)',
          transition: 'all 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
        >
          <Plus size={12} /> ADD TASK
        </button>
      )}
    </div>
  );
}
