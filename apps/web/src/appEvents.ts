export const APP_EVENT = {
  ALERT_SELECTED: 'app/ALERT_SELECTED',
} as const;

export type AppEvent =
  | { type: typeof APP_EVENT.ALERT_SELECTED; payload: { alertId: string } };
