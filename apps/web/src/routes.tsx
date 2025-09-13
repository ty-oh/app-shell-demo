import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useLastEvent, useAppDispatch, clear, emit } from './store';
import { APP_EVENT } from './appEvents';

import { AlertsPanel } from '@demo/feature-alerts';
import { DashboardRoute } from '@demo/feature-dashboard';

export function AppRoutes() {
  const last = useLastEvent();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSelectAlert = (alertId: string) => {
    dispatch(emit({ type: APP_EVENT.ALERT_SELECTED, payload: { alertId } }));
  };

  useEffect(() => {
    if (!last) return;
    if (last.type === APP_EVENT.ALERT_SELECTED) {
      navigate(`/dashboard?alertId=${last.payload.alertId}`);
    }
    dispatch(clear());
  }, [last, dispatch, navigate]);

  return (
    <>
      <nav style={{ display: 'flex', gap: 12, padding: 12, borderBottom: '1px solid #ddd' }}>
        <Link to="/alerts">Alerts</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>
      <Routes>
        <Route path="/alerts" element={<AlertsPanel onSelectAlert={handleSelectAlert} />} />
        <Route path="/dashboard" element={<DashboardRoute />} />
        <Route path="*" element={<div style={{ padding: 16 }}>Go to /alerts</div>} />
      </Routes>
    </>
  );
}
