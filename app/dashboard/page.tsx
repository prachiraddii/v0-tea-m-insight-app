'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { NavigationHeader } from '@/components/navigation-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getAllReports, updateReportStatus, getUserSession } from '@/lib/storage';
import { getRiskColor } from '@/lib/risk-classifier';
import type { AnimalReport } from '@/lib/storage';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [reports, setReports] = useState<AnimalReport[]>([]);
  const [filteredReports, setFilteredReports] = useState<AnimalReport[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'in-progress' | 'resolved'>('all');
  const [filterRisk, setFilterRisk] = useState<'all' | 'High' | 'Medium' | 'Low'>('all');
  const [filterType, setFilterType] = useState<string>('all');

  useEffect(() => {
    const session = getUserSession();
    if (!session) {
      router.push('/login');
    } else {
      setUser(session);
      const allReports = getAllReports();
      setReports(allReports);
      setLoading(false);
    }
  }, [router]);

  // Apply filters
  useEffect(() => {
    let filtered = reports;

    if (filterStatus !== 'all') {
      filtered = filtered.filter(r => r.status === filterStatus);
    }

    if (filterRisk !== 'all') {
      filtered = filtered.filter(r => r.riskLevel === filterRisk);
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(r => r.animalType === filterType);
    }

    // Sort by timestamp descending
    filtered = filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    setFilteredReports(filtered);
  }, [reports, filterStatus, filterRisk, filterType]);

  const handleStatusChange = (reportId: string, newStatus: AnimalReport['status']) => {
    updateReportStatus(reportId, newStatus);
    const updated = reports.map(r => r.id === reportId ? { ...r, status: newStatus } : r);
    setReports(updated);
  };

  const getAnimalTypes = (): string[] => {
    const types = new Set(reports.map(r => r.animalType));
    return Array.from(types).sort();
  };

  const getStats = () => {
    const total = reports.length;
    const pending = reports.filter(r => r.status === 'pending').length;
    const inProgress = reports.filter(r => r.status === 'in-progress').length;
    const resolved = reports.filter(r => r.status === 'resolved').length;
    const highRisk = reports.filter(r => r.riskLevel === 'High').length;

    return { total, pending, inProgress, resolved, highRisk };
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 flex items-center justify-center">
        <div className="animate-pulse text-2xl font-bold text-primary">Loading...</div>
      </div>
    );
  }

  const stats = getStats();
  const animalTypes = getAnimalTypes();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <NavigationHeader userName={user.userName} userRole={user.userRole} />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header with CTA */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Manage and track animal incident reports</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Button
              onClick={() => router.push('/qr-scanner')}
              className="bg-accent hover:bg-accent/90 text-white font-semibold"
            >
              📱 Scan Animal
            </Button>
            <Button
              onClick={() => router.push('/report')}
              className="bg-primary hover:bg-primary/90 text-white font-semibold"
            >
              + New Report
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <StatCard
            title="Total Reports"
            value={stats.total}
            icon="📊"
            color="from-primary to-accent"
          />
          <StatCard
            title="Pending"
            value={stats.pending}
            icon="⏳"
            color="from-yellow-400 to-orange-400"
          />
          <StatCard
            title="In Progress"
            value={stats.inProgress}
            icon="🔄"
            color="from-blue-400 to-cyan-400"
          />
          <StatCard
            title="Resolved"
            value={stats.resolved}
            icon="✅"
            color="from-green-400 to-teal-400"
          />
          <StatCard
            title="High Risk"
            value={stats.highRisk}
            icon="⚠️"
            color="from-red-400 to-pink-400"
          />
        </div>

        {/* Filters */}
        <Card className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-6 mb-8">
          <h3 className="text-lg font-bold text-foreground mb-4">Filter Reports</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Status Filter */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Status
              </label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-white/30 dark:border-white/10 text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>

            {/* Risk Filter */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Risk Level
              </label>
              <select
                value={filterRisk}
                onChange={(e) => setFilterRisk(e.target.value as any)}
                className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-white/30 dark:border-white/10 text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              >
                <option value="all">All Risks</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            {/* Animal Type Filter */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Animal Type
              </label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-white/30 dark:border-white/10 text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              >
                <option value="all">All Animals</option>
                {animalTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Reset Button */}
            <div className="flex items-end">
              <Button
                onClick={() => {
                  setFilterStatus('all');
                  setFilterRisk('all');
                  setFilterType('all');
                }}
                variant="outline"
                className="w-full text-foreground border-primary/30 hover:border-primary"
              >
                Reset Filters
              </Button>
            </div>
          </div>
        </Card>

        {/* Reports List */}
        <div className="space-y-4">
          {filteredReports.length === 0 ? (
            <Card className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-12 text-center">
              <p className="text-muted-foreground text-lg">
                {reports.length === 0
                  ? 'No reports yet. Create your first report!'
                  : 'No reports match your filters. Try adjusting them.'}
              </p>
            </Card>
          ) : (
            filteredReports.map(report => (
              <ReportCard
                key={report.id}
                report={report}
                onStatusChange={handleStatusChange}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: string;
  color: string;
}) {
  return (
    <Card className={`backdrop-blur-md bg-gradient-to-br ${color} border-0 p-6 text-white shadow-lg hover:shadow-xl transition-shadow`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-90 mb-1">{title}</p>
          <p className="text-3xl font-bold">{value}</p>
        </div>
        <div className="text-4xl opacity-80">{icon}</div>
      </div>
    </Card>
  );
}

function ReportCard({
  report,
  onStatusChange,
}: {
  report: AnimalReport;
  onStatusChange: (id: string, status: AnimalReport['status']) => void;
}) {
  const riskColor = getRiskColor(report.riskLevel);
  const timeAgo = new Date(report.timestamp).toLocaleDateString();

  return (
    <Card className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-6 hover:shadow-lg transition-all duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">
              {report.animalType === 'Dog'
                ? '🐕'
                : report.animalType === 'Cat'
                  ? '🐈'
                  : report.animalType === 'Monkey'
                    ? '🐵'
                    : report.animalType === 'Cow'
                      ? '🐄'
                      : report.animalType === 'Goat'
                        ? '🐐'
                        : report.animalType === 'Bird'
                          ? '🦅'
                          : '🐾'}
            </span>
            <div>
              <h3 className="text-lg font-bold text-foreground">
                {report.animalType} Incident
              </h3>
              <p className="text-xs text-muted-foreground">{timeAgo}</p>
            </div>
          </div>

          {/* Details */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="text-sm font-semibold text-foreground">{report.address}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Behavior</p>
              <p className="text-sm font-semibold text-foreground">{report.behavior}</p>
            </div>
          </div>

          {report.description && (
            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
              {report.description}
            </p>
          )}

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mt-4">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white"
              style={{ backgroundColor: riskColor }}
            >
              {report.riskLevel} Risk
            </span>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-muted text-foreground">
              {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
            </span>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-muted text-foreground">
              {report.userRole}
            </span>
          </div>
        </div>

        {/* Status Dropdown */}
        <div className="sm:text-right">
          <p className="text-xs text-muted-foreground mb-2">Update Status</p>
          <select
            value={report.status}
            onChange={(e) => onStatusChange(report.id, e.target.value as any)}
            className="px-3 py-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-white/30 dark:border-white/10 text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm font-semibold"
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>
    </Card>
  );
}
