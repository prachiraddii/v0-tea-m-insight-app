import { RiskLevel, classifyRisk } from './risk-classifier';

export interface AnimalReport {
  id: string;
  userRole: string;
  animalType: string;
  behavior: string;
  location: { lat: number; lng: number };
  address: string;
  description: string;
  imageUrl?: string;
  riskLevel: RiskLevel;
  timestamp: string;
  status: 'pending' | 'in-progress' | 'resolved';
}

const REPORTS_KEY = 'team_insight_reports';
const USER_KEY = 'team_insight_user';

export const saveReport = (report: Omit<AnimalReport, 'id' | 'timestamp' | 'riskLevel'>): AnimalReport => {
  const allReports = getAllReports();
  
  const newReport: AnimalReport = {
    ...report,
    id: Date.now().toString(),
    timestamp: new Date().toISOString(),
    riskLevel: classifyRisk(report.behavior),
  };
  
  allReports.push(newReport);
  localStorage.setItem(REPORTS_KEY, JSON.stringify(allReports));
  
  return newReport;
};

export const getAllReports = (): AnimalReport[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const reports = localStorage.getItem(REPORTS_KEY);
    return reports ? JSON.parse(reports) : [];
  } catch {
    return [];
  }
};

export const getReportsByRole = (userRole: string): AnimalReport[] => {
  return getAllReports().filter(report => report.userRole === userRole);
};

export const updateReportStatus = (reportId: string, status: AnimalReport['status']): void => {
  const allReports = getAllReports();
  const updated = allReports.map(report =>
    report.id === reportId ? { ...report, status } : report
  );
  localStorage.setItem(REPORTS_KEY, JSON.stringify(updated));
};

export const saveUserSession = (userId: string, userRole: string, userName: string): void => {
  localStorage.setItem(USER_KEY, JSON.stringify({ userId, userRole, userName }));
};

export const getUserSession = (): { userId: string; userRole: string; userName: string } | null => {
  if (typeof window === 'undefined') return null;
  
  try {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

export const clearUserSession = (): void => {
  localStorage.removeItem(USER_KEY);
};
