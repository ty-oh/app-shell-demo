import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchDashboardSummary } from '@demo/domain-sdk';

export default function DashboardRoute() {
  const [params] = useSearchParams();
  const [data, setData] = useState<{ title: string; content: string } | null>(null);

  const alertId = params.get('alertId') ?? undefined;

  useEffect(() => {
    fetchDashboardSummary(alertId).then(setData);
  }, [alertId]);

  return (
    <div style={{ padding: 16 }}>
      <h2>{data?.title ?? 'Dashboard'}</h2>
      <div>Query: alertId = <b>{alertId ?? '(none)'}</b></div>
      <div style={{ marginTop: 8, padding: 12, border: '1px solid #ddd' }}>
        {data?.content}
      </div>
    </div>
  );
}
