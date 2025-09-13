export interface Alert {
  id: string;
  host: string;
  level: 'INFO' | 'WARN' | 'ERROR';
  message: string;
}
