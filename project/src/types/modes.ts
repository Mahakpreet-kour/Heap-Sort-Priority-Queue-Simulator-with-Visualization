export type VisualizationMode = 'normal' | 'process-scheduling' | 'event-simulation';

export interface Process {
  id: string;
  name: string;
  priority: number;
  type: 'system' | 'user' | 'real-time' | 'background';
  description: string;
}

export interface Event {
  id: string;
  name: string;
  timestamp: number;
  type: 'network' | 'user-action' | 'system' | 'scheduled';
  description: string;
}

