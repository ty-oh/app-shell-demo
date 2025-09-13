import { useEffect, useState } from 'react';
import { fetchAlerts, type Alert } from '@demo/domain-sdk';

export interface AlertsPanelProps {
  onSelectAlert?: (alertId: string) => void;
}

export default function AlertsPanel({ onSelectAlert }: AlertsPanelProps) {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    fetchAlerts().then(setAlerts);
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <h2>Alerts</h2>
      <ul style={{ lineHeight: 1.8 }}>
        {alerts.map(a => (
          <li key={a.id}>
            <button onClick={() => onSelectAlert?.(a.id)}>
              Focus Dashboard by <b>{a.id}</b>
            </button>
            &nbsp;| {a.level} | {a.host} | {a.message}
          </li>
        ))}
      </ul>
    </div>
  );
}
