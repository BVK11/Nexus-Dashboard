import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Zap } from 'lucide-react';
import { useAgent } from '../hooks/useRealtime';

const QUICK_ACTIONS = [
  'System status summary',
  'Security alerts',
  'Check CPU spike',
  'SSL cert expiry',
  'Redis memory issue',
  'Disk usage',
];

function MessageBubble({ msg }) {
  const isBot = msg.role === 'assistant';
  return (
    <div style={{
      display: 'flex',
      flexDirection: isBot ? 'row' : 'row-reverse',
      gap: 8,
      alignItems: 'flex-start',
      animation: 'slide-in 0.25s ease both',
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
        background: isBot ? 'rgba(56,189,248,0.1)' : 'rgba(129,140,248,0.1)',
        border: `1px solid ${isBot ? 'rgba(56,189,248,0.3)' : 'rgba(129,140,248,0.3)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {isBot ? <Bot size={13} color="var(--accent)" /> : <User size={13} color="var(--accent2)" />}
      </div>
      <div style={{
        maxWidth: '82%',
        background: isBot ? 'var(--bg3)' : 'rgba(129,140,248,0.1)',
        border: `1px solid ${isBot ? 'var(--border)' : 'rgba(129,140,248,0.2)'}`,
        borderRadius: isBot ? '4px 12px 12px 12px' : '12px 4px 12px 12px',
        padding: '8px 12px',
      }}>
        <div style={{
          fontSize: 12, color: 'var(--text)', lineHeight: 1.6,
          whiteSpace: 'pre-wrap', fontFamily: isBot ? 'var(--font-mono)' : 'var(--font-ui)',
          fontSize: isBot ? 11 : 12,
        }}>
          {msg.content}
        </div>
        <div style={{ fontSize: 9, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', marginTop: 4 }}>
          {msg.timestamp.toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <div style={{
        width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
        background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Bot size={13} color="var(--accent)" />
      </div>
      <div style={{ display: 'flex', gap: 4, padding: '10px 14px', background: 'var(--bg3)', borderRadius: '4px 12px 12px 12px', border: '1px solid var(--border)' }}>
        {[0, 1, 2].map(i => (
          <span key={i} style={{
            width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)',
            display: 'inline-block', opacity: 0.4,
            animation: `pulse-glow 1s ease infinite`,
            animationDelay: `${i * 0.2}s`,
          }} />
        ))}
      </div>
    </div>
  );
}

export default function AIAgent() {
  const { messages, loading, sendMessage } = useAgent();
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handle = () => {
    if (input.trim() && !loading) {
      sendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 8 }}>
      <div style={{
        flex: 1, overflowY: 'auto', display: 'flex',
        flexDirection: 'column', gap: 10, paddingRight: 4,
      }}>
        {messages.map((msg, i) => <MessageBubble key={i} msg={msg} />)}
        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: 4, paddingTop: 4,
        borderTop: '1px solid var(--border)',
      }}>
        {QUICK_ACTIONS.map(qa => (
          <button key={qa} onClick={() => { if (!loading) sendMessage(qa); }} style={{
            background: 'var(--bg3)', border: '1px solid var(--border)',
            borderRadius: 20, color: 'var(--text-muted)', padding: '3px 8px',
            fontSize: 10, fontFamily: 'var(--font-mono)', cursor: 'pointer',
            transition: 'all 0.15s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
          >
            {qa}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 6 }}>
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handle()}
          placeholder="Ask NEXUS anything about your systems..."
          disabled={loading}
          style={{
            flex: 1, background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '9px 12px', color: 'var(--text)',
            fontSize: 12, fontFamily: 'var(--font-ui)', outline: 'none',
            transition: 'border-color 0.2s',
          }}
          onFocus={e => e.target.style.borderColor = 'var(--border-bright)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />
        <button onClick={handle} disabled={loading || !input.trim()} style={{
          background: input.trim() && !loading ? 'var(--accent)' : 'var(--bg2)',
          border: '1px solid var(--border)',
          borderRadius: 10, color: input.trim() && !loading ? '#000' : 'var(--text-dim)',
          width: 38, cursor: input.trim() && !loading ? 'pointer' : 'not-allowed',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s', flexShrink: 0,
        }}>
          <Send size={14} />
        </button>
      </div>
    </div>
  );
}
