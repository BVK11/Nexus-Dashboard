import { useState, useEffect, useCallback } from 'react';

// Simulates real-time data with realistic fluctuations
export function useSystemMetrics() {
  const [metrics, setMetrics] = useState({
    cpu: 34,
    memory: 62,
    disk: 47,
    network: { in: 12.4, out: 3.1 },
    uptime: '14d 6h 32m',
    processes: 187,
    temp: 52,
    history: Array.from({ length: 20 }, (_, i) => ({
      t: i,
      cpu: 20 + Math.random() * 40,
      mem: 55 + Math.random() * 20,
    })),
  });

  useEffect(() => {
    const id = setInterval(() => {
      setMetrics(prev => {
        const newCpu = Math.max(5, Math.min(95, prev.cpu + (Math.random() - 0.48) * 8));
        const newMem = Math.max(30, Math.min(90, prev.memory + (Math.random() - 0.5) * 3));
        const newHistory = [...prev.history.slice(1), { t: Date.now(), cpu: newCpu, mem: newMem }];
        return {
          ...prev,
          cpu: +newCpu.toFixed(1),
          memory: +newMem.toFixed(1),
          network: {
            in: +(Math.random() * 80 + 5).toFixed(1),
            out: +(Math.random() * 25 + 1).toFixed(1),
          },
          processes: prev.processes + Math.floor((Math.random() - 0.5) * 3),
          temp: Math.max(40, Math.min(85, prev.temp + (Math.random() - 0.5) * 2)),
          history: newHistory,
        };
      });
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return metrics;
}

// Simulated live news feed (IT/Tech focused)
const NEWS_POOL = [
  { id: 1, title: 'Critical zero-day vulnerability found in OpenSSL — patch now', source: 'SecurityWeek', time: '2m ago', severity: 'critical', tag: 'Security' },
  { id: 2, title: 'Kubernetes 1.31 released with enhanced resource management', source: 'CNCF Blog', time: '18m ago', severity: 'info', tag: 'DevOps' },
  { id: 3, title: 'Microsoft Azure outage affects East US regions — incident ongoing', source: 'Azure Status', time: '34m ago', severity: 'warn', tag: 'Cloud' },
  { id: 4, title: 'GitHub Copilot now supports workspace-level context indexing', source: 'GitHub Blog', time: '1h ago', severity: 'info', tag: 'AI/Dev' },
  { id: 5, title: 'New ransomware campaign targeting Linux servers via SSH brute force', source: 'Bleeping Computer', time: '1h ago', severity: 'critical', tag: 'Security' },
  { id: 6, title: 'Terraform 1.8 introduces provider-defined functions', source: 'HashiCorp', time: '2h ago', severity: 'info', tag: 'DevOps' },
  { id: 7, title: 'AWS announces 30% price cut on EC2 compute-optimized instances', source: 'AWS News', time: '2h ago', severity: 'info', tag: 'Cloud' },
  { id: 8, title: 'CISA adds 3 new CVEs to Known Exploited Vulnerabilities catalog', source: 'CISA', time: '3h ago', severity: 'warn', tag: 'Security' },
  { id: 9, title: 'Docker Desktop 4.30 brings new volume management UI', source: 'Docker Blog', time: '4h ago', severity: 'info', tag: 'DevOps' },
  { id: 10, title: 'Grafana 11 released — new AI-powered anomaly detection', source: 'Grafana Labs', time: '5h ago', severity: 'info', tag: 'Monitoring' },
];

export function useNewsFeed() {
  const [news, setNews] = useState(NEWS_POOL.slice(0, 6));
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      const shuffled = [...NEWS_POOL].sort(() => Math.random() - 0.5).slice(0, 6);
      setNews(shuffled);
      setLoading(false);
    }, 800);
  }, []);

  return { news, loading, refresh };
}

// Simulated tasks/tickets
const INITIAL_TASKS = [
  { id: 1, title: 'Patch OpenSSL on prod-servers cluster', priority: 'critical', status: 'pending', assignee: 'You', due: 'Today' },
  { id: 2, title: 'Review Terraform plan for new VPC', priority: 'high', status: 'in-progress', assignee: 'You', due: 'Tomorrow' },
  { id: 3, title: 'Update SSL certificates for api.internal', priority: 'high', status: 'pending', assignee: 'You', due: 'Jun 1' },
  { id: 4, title: 'Audit IAM roles in AWS staging account', priority: 'medium', status: 'in-progress', assignee: 'You', due: 'Jun 3' },
  { id: 5, title: 'Optimize MongoDB indexes on analytics DB', priority: 'medium', status: 'pending', assignee: 'You', due: 'Jun 5' },
  { id: 6, title: 'Document incident response runbook', priority: 'low', status: 'pending', assignee: 'You', due: 'Jun 10' },
];

export function useTasks() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const updateStatus = useCallback((id, status) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  }, []);

  const addTask = useCallback((title, priority = 'medium') => {
    setTasks(prev => [...prev, {
      id: Date.now(),
      title,
      priority,
      status: 'pending',
      assignee: 'You',
      due: 'TBD'
    }]);
  }, []);

  return { tasks, updateStatus, addTask };
}

// Simulated service health
export function useServiceHealth() {
  const [services, setServices] = useState([
    { name: 'API Gateway', status: 'healthy', latency: 12, uptime: '99.98%' },
    { name: 'Auth Service', status: 'healthy', latency: 8, uptime: '100%' },
    { name: 'Database (Primary)', status: 'healthy', latency: 3, uptime: '99.99%' },
    { name: 'Redis Cache', status: 'degraded', latency: 145, uptime: '98.2%' },
    { name: 'Message Queue', status: 'healthy', latency: 22, uptime: '99.95%' },
    { name: 'CDN Edge', status: 'healthy', latency: 5, uptime: '100%' },
    { name: 'Backup Worker', status: 'down', latency: null, uptime: '94.1%' },
    { name: 'Monitoring Agent', status: 'healthy', latency: 1, uptime: '99.99%' },
  ]);

  useEffect(() => {
    const id = setInterval(() => {
      setServices(prev => prev.map(s => ({
        ...s,
        latency: s.latency ? Math.max(1, s.latency + Math.floor((Math.random() - 0.5) * 10)) : null,
      })));
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return services;
}

// Clock
export function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

// AI Agent conversation
export function useAgent() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "NEXUS online. I'm your AI ops agent — ask me anything about your systems, services, tasks, or recent alerts.",
      timestamp: new Date(),
    }
  ]);
  const [loading, setLoading] = useState(false);

  const AGENT_RESPONSES = {
    cpu: () => `Current CPU usage is ${(20 + Math.random() * 60).toFixed(1)}%. The spike you're seeing is likely from the backup job that started ~8 minutes ago on node prod-03. No action needed unless it stays above 85% for more than 10 minutes.`,
    memory: () => `Memory is at ${(50 + Math.random() * 30).toFixed(1)}% across the cluster. Redis cache on node prod-04 is consuming 2.1 GB more than baseline — this correlates with the degraded status. Recommend flushing the volatile-lru keys or restarting the cache pod.`,
    security: () => `2 critical security items need your attention:\n1. OpenSSL CVE-2024-0727 — affects 3 production nodes. Patch available. ETA: 15 min downtime with rolling restart.\n2. SSH brute-force attempts detected on jump-host from 185.220.x.x — recommend adding that CIDR to your deny list.`,
    disk: () => `Disk usage is healthy overall at 47%. However, /var/log on prod-02 is at 89% — logs aren't rotating properly. Run: \`sudo logrotate -f /etc/logrotate.conf\` or increase retention policy. Alert threshold is 90%.`,
    status: () => `System summary as of right now:\n✓ 6/8 services healthy\n⚠ Redis degraded (high latency: ~145ms)\n✗ Backup Worker is down — last successful run was 6h ago\nOverall health score: 78/100`,
    ssl: () => `SSL certificate for api.internal expires in 12 days (June 7). I can generate the renewal command:\n\`certbot renew --cert-name api.internal --deploy-hook "systemctl reload nginx"\`\nSchedule this for tonight's maintenance window.`,
    default: (q) => `Processing your query about "${q}"...\n\nBased on current system telemetry and recent incident logs, I've analyzed the relevant data points. No immediate critical action required for this item, but I've flagged it in your task queue for review. Want me to pull detailed logs or create an incident ticket?`,
  };

  const sendMessage = useCallback(async (input) => {
    const userMsg = { role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    await new Promise(r => setTimeout(r, 900 + Math.random() * 600));

    const lower = input.toLowerCase();
    let response;
    if (lower.includes('cpu') || lower.includes('processor')) response = AGENT_RESPONSES.cpu();
    else if (lower.includes('memory') || lower.includes('ram') || lower.includes('redis')) response = AGENT_RESPONSES.memory();
    else if (lower.includes('security') || lower.includes('vuln') || lower.includes('cve') || lower.includes('patch')) response = AGENT_RESPONSES.security();
    else if (lower.includes('disk') || lower.includes('storage') || lower.includes('log')) response = AGENT_RESPONSES.disk();
    else if (lower.includes('status') || lower.includes('health') || lower.includes('summary')) response = AGENT_RESPONSES.status();
    else if (lower.includes('ssl') || lower.includes('cert')) response = AGENT_RESPONSES.ssl();
    else response = AGENT_RESPONSES.default(input);

    setMessages(prev => [...prev, { role: 'assistant', content: response, timestamp: new Date() }]);
    setLoading(false);
  }, []);

  return { messages, loading, sendMessage };
}
