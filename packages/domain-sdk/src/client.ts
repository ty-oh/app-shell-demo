import type { Alert } from './types';

const MOCK: Alert[] = [
  { id: 'a-1', host: 'host-01', level: 'WARN',  message: 'Disk usage high' },
  { id: 'a-2', host: 'host-02', level: 'ERROR', message: 'Container down' },
  { id: 'a-3', host: 'host-03', level: 'INFO',  message: 'Backup completed' }
];

export async function fetchAlerts(): Promise<Alert[]> {
  await new Promise(r => setTimeout(r, 200));
  return MOCK;
}

export async function fetchDashboardSummary(alertId?: string): Promise<{ title: string; content: string; }> {
  await new Promise(r => setTimeout(r, 200));
  return {
    title: 'Dashboard',
    content: alertId ? `Focused by alertId=${alertId}` : 'No focus'
  };
}
