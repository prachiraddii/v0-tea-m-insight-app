'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { NavigationHeader } from '@/components/navigation-header';
import { Card } from '@/components/ui/card';
import { getAllReports, getUserSession } from '@/lib/storage';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import type { AnimalReport } from '@/lib/storage';

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [reports, setReports] = useState<AnimalReport[]>([]);

  useEffect(() => {
    const session = getUserSession();
    if (!session) {
      router.push('/login');
    } else if (session.userRole !== 'Admin') {
      router.push('/dashboard');
    } else {
      setUser(session);
      setReports(getAllReports());
      setLoading(false);
    }
  }, [router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 flex items-center justify-center">
        <div className="animate-pulse text-2xl font-bold text-primary">Loading...</div>
      </div>
    );
  }

  const getChartData = () => {
    // Risk distribution
    const riskData = [
      { name: 'High Risk', value: reports.filter(r => r.riskLevel === 'High').length },
      { name: 'Medium Risk', value: reports.filter(r => r.riskLevel === 'Medium').length },
      { name: 'Low Risk', value: reports.filter(r => r.riskLevel === 'Low').length },
    ];

    // Status distribution
    const statusData = [
      { name: 'Pending', value: reports.filter(r => r.status === 'pending').length },
      { name: 'In Progress', value: reports.filter(r => r.status === 'in-progress').length },
      { name: 'Resolved', value: reports.filter(r => r.status === 'resolved').length },
    ];

    // Animal type distribution
    const animalTypeMap = new Map<string, number>();
    reports.forEach(r => {
      animalTypeMap.set(r.animalType, (animalTypeMap.get(r.animalType) || 0) + 1);
    });
    const animalTypeData = Array.from(animalTypeMap.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    // Timeline data (last 7 reports)
    const timelineData = reports
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
      .slice(-7)
      .map((r, i) => ({
        date: new Date(r.timestamp).toLocaleDateString(),
        count: i + 1,
      }));

    return { riskData, statusData, animalTypeData, timelineData };
  };

  const getHeatmapData = () => {
    // Group reports by location
    const locationMap = new Map<string, { count: number; riskLevel: string; lat: number; lng: number }>();
    
    reports.forEach(r => {
      const key = `${r.lat.toFixed(2)}_${r.lng.toFixed(2)}`;
      if (locationMap.has(key)) {
        const current = locationMap.get(key)!;
        current.count += 1;
      } else {
        locationMap.set(key, {
          count: 1,
          riskLevel: r.riskLevel,
          lat: r.lat,
          lng: r.lng,
        });
      }
    });

    return Array.from(locationMap.values());
  };

  const getStats = () => {
    const total = reports.length;
    const avgLocationsPerReport = reports.length > 0 ? (reports.reduce((sum, r) => sum + 1, 0) / new Set(reports.map(r => `${r.lat}_${r.lng}`)).size).toFixed(1) : 0;
    const mostCommonAnimal = reports.length > 0
      ? Object.entries(
          reports.reduce((acc: Record<string, number>, r) => {
            acc[r.animalType] = (acc[r.animalType] || 0) + 1;
            return acc;
          }, {})
        ).sort(([, a], [, b]) => b - a)[0][0]
      : 'N/A';
    const resolvedPercentage = reports.length > 0
      ? ((reports.filter(r => r.status === 'resolved').length / reports.length) * 100).toFixed(1)
      : '0';

    return { total, mostCommonAnimal, resolvedPercentage, avgLocationsPerReport };
  };

  const { riskData, statusData, animalTypeData, timelineData } = getChartData();
  const heatmapData = getHeatmapData();
  const stats = getStats();

  const COLORS = {
    high: '#DC2626',
    medium: '#F59E0B',
    low: '#10B981',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <NavigationHeader userName={user.userName} userRole={user.userRole} />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Admin Analytics</h1>
          <p className="text-muted-foreground">Comprehensive insights and data visualization</p>
        </div>

        {/* Key Metrics */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard
            title="Total Reports"
            value={stats.total}
            subtitle="All time"
            icon="📊"
            color="from-primary to-accent"
          />
          <MetricCard
            title="Most Common"
            value={stats.mostCommonAnimal}
            subtitle="Animal type"
            icon="🐾"
            color="from-blue-400 to-cyan-400"
          />
          <MetricCard
            title="Resolution Rate"
            value={`${stats.resolvedPercentage}%`}
            subtitle="Resolved incidents"
            icon="✅"
            color="from-green-400 to-teal-400"
          />
          <MetricCard
            title="Active Zones"
            value={heatmapData.length}
            subtitle="Unique locations"
            icon="📍"
            color="from-orange-400 to-red-400"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Risk Distribution */}
          <Card className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Risk Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={riskData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  <Cell fill={COLORS.high} />
                  <Cell fill={COLORS.medium} />
                  <Cell fill={COLORS.low} />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Status Distribution */}
          <Card className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Status Overview</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="currentColor" />
                <YAxis stroke="currentColor" />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }} />
                <Bar dataKey="value" fill="#FF8C42" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Animal Type Distribution */}
          <Card className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Animal Type Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={animalTypeData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis type="number" stroke="currentColor" />
                <YAxis dataKey="name" type="category" stroke="currentColor" />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }} />
                <Bar dataKey="value" fill="#FFB347" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Timeline */}
          <Card className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Report Timeline</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="currentColor" />
                <YAxis stroke="currentColor" />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="count" stroke="#FF8C42" strokeWidth={2} dot={{ fill: '#FF8C42' }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Heatmap Section */}
        <Card className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-6 mb-8">
          <h3 className="text-lg font-bold text-foreground mb-4">Incident Heatmap</h3>
          <div className="space-y-4">
            {heatmapData.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No location data available. Reports will appear here once submitted.
              </p>
            ) : (
              <div className="grid gap-2 max-h-96 overflow-y-auto">
                {heatmapData
                  .sort((a, b) => b.count - a.count)
                  .map((zone, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-white/20"
                    >
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-foreground">
                          Zone {index + 1}: ({zone.lat.toFixed(4)}, {zone.lng.toFixed(4)})
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {zone.count} incident{zone.count !== 1 ? 's' : ''} reported
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white"
                          style={{
                            backgroundColor:
                              zone.riskLevel === 'High'
                                ? COLORS.high
                                : zone.riskLevel === 'Medium'
                                  ? COLORS.medium
                                  : COLORS.low,
                          }}
                        >
                          {zone.riskLevel}
                        </span>
                        <span className="text-lg font-bold text-primary">{zone.count}</span>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Recent Incidents</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {reports
              .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
              .slice(0, 10)
              .map((report, index) => (
                <div
                  key={report.id}
                  className="flex items-start justify-between p-3 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-white/20"
                >
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">
                      {report.animalType} - {report.behavior}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(report.timestamp).toLocaleDateString()} by {report.userRole}
                    </p>
                  </div>
                  <span
                    className="inline-block px-2 py-1 rounded text-xs font-semibold text-white"
                    style={{
                      backgroundColor:
                        report.riskLevel === 'High'
                          ? COLORS.high
                          : report.riskLevel === 'Medium'
                            ? COLORS.medium
                            : COLORS.low,
                    }}
                  >
                    {report.riskLevel}
                  </span>
                </div>
              ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  subtitle,
  icon,
  color,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: string;
  color: string;
}) {
  return (
    <Card className={`backdrop-blur-md bg-gradient-to-br ${color} border-0 p-6 text-white shadow-lg hover:shadow-xl transition-all`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm opacity-90">{title}</p>
          <p className="text-3xl font-bold mt-1">{value}</p>
          <p className="text-xs opacity-80 mt-1">{subtitle}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </Card>
  );
}
