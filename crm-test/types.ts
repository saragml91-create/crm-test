
export interface Visit {
  id: number;
  user: string;
  visitedUser: string;
  date: string;
  notes: string;
  timestamp: string;
}

export type Tab = 'recordVisit' | 'myVisits' | 'reports' | 'dashboardTab';
