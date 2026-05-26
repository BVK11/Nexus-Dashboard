import React from 'react';
import './index.css';
import Header from './components/Header';
import Panel from './components/Panel';
import SystemMetrics from './components/SystemMetrics';
import ServiceHealth from './components/ServiceHealth';
import NewsFeed from './components/NewsFeed';
import TaskBoard from './components/TaskBoard';
import AIAgent from './components/AIAgent';
import { Cpu, Server, Newspaper, ListChecks, Bot } from 'lucide-react';

export default function App() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      overflow: 'hidden',
      background: 'var(--bg)',
    }}>
      {/* Subtle grid background */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(56,189,248,0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(56,189,248,0.02) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
      }} />

      <Header activeAlerts={2} />

      {/* Main grid */}
      <main style={{
        flex: 1,
        overflow: 'hidden',
        padding: '12px 16px 14px',
        display: 'grid',
        gridTemplateColumns: '300px 1fr 300px',
        gridTemplateRows: '1fr 1fr',
        gap: 10,
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Column 1, Row 1: System Metrics */}
        <Panel title="System Metrics" icon={Cpu} accent="var(--accent)">
          <SystemMetrics />
        </Panel>

        {/* Column 2, Row 1+2 (tall): AI Agent */}
        <Panel
          title="NEXUS Agent"
          icon={Bot}
          accent="var(--accent2)"
          badge="AI"
          style={{ gridRow: '1 / 3' }}
        >
          <AIAgent />
        </Panel>

        {/* Column 3, Row 1: Service Health */}
        <Panel title="Service Health" icon={Server} accent="var(--accent3)">
          <ServiceHealth />
        </Panel>

        {/* Column 1, Row 2: News Feed */}
        <Panel title="IT / Security Feed" icon={Newspaper} accent="var(--warn)">
          <NewsFeed />
        </Panel>

        {/* Column 3, Row 2: Task Board */}
        <Panel title="Task Board" icon={ListChecks} accent="var(--accent2)" badge="TODO">
          <TaskBoard />
        </Panel>
      </main>
    </div>
  );
}
