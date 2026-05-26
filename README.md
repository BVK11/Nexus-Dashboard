# NEXUS — AI Agent Dashboard

A professional IT operations dashboard built with React.js, featuring a live AI agent and real-time system data.

## What Was Built

A single-screen dashboard for IT professionals with 5 panels:

1. **System Metrics** — CPU, Memory, Disk, Temperature, Network in/out, and a live area chart of CPU/MEM trend. All values update every 2 seconds with realistic fluctuation.

2. **NEXUS AI Agent** — A conversational AI ops assistant in the center panel. Ask it about CPU spikes, security alerts, SSL expiry, disk issues, etc. Includes quick-action buttons for common queries.

3. **Service Health** — 8 live services with status (healthy/degraded/down), latency, and uptime. Latency updates every 3 seconds.

4. **IT/Security News Feed** — Curated tech and security headlines with severity tagging (CRITICAL, WARN, INFO) and refresh capability.

5. **Task Board** — Kanban-style task tracker with priority labels, status cycling (click to advance), and add-task functionality.

## Tech Stack

- **React 18** — Component-based UI
- **Recharts** — Area chart for CPU/MEM trend
- **Lucide React** — Icon system
- **Custom hooks** — `useSystemMetrics`, `useServiceHealth`, `useTasks`, `useNewsFeed`, `useAgent`, `useClock`
- **CSS Variables** — Dark theme design system
- **Google Fonts** — Syne (UI) + Space Mono (monospace data)

## Design Decisions

- **Dark terminal aesthetic** — Appropriate for IT ops; reduces eye strain on long sessions
- **3-column fixed layout** — AI agent takes center priority (fullscreen height); utilities on left, health + tasks on right
- **Real-time without backend** — All data is simulated via setInterval hooks with realistic deltas; easily replaceable with real APIs
- **Monospace for data** — Numbers and metrics use Space Mono for visual clarity

## Running the Project

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## What I'd Improve

- **Real API integrations**: Replace simulated data with actual Prometheus/Grafana APIs for system metrics, PagerDuty for alerts, Jira for tasks, and RSS feeds for news
- **Claude API for the agent**: Wire the chat to the Anthropic API with tool-calling so the agent can actually query live data
- **WebSocket support**: Push real-time events rather than polling intervals
- **Multi-user auth**: JWT-based login with role-based panel visibility
- **Mobile responsive**: Current layout is designed for 1440px+ desktop
- **Persistent tasks**: LocalStorage or a backend DB for task persistence across sessions
- **Alert notifications**: Browser push notifications for critical severity events
