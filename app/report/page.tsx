'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { NavigationHeader } from '@/components/navigation-header';
import { ReportForm } from '@/components/report-form';
import { Card } from '@/components/ui/card';
import { getUserSession } from '@/lib/storage';

export default function ReportPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = getUserSession();
    if (!session) {
      router.push('/login');
    } else {
      setUser(session);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <NavigationHeader userName={user.userName} userRole={user.userRole} />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form column */}
          <div className="lg:col-span-2">
            <ReportForm
              userRole={user.userRole}
              onReportSubmitted={() => {
                setTimeout(() => router.push('/dashboard'), 1500);
              }}
            />
          </div>

          {/* Info column */}
          <div className="space-y-6">
            {/* How to Report */}
            <Card className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">How to Report</h3>
              <ol className="space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                    1
                  </span>
                  <span>Select the type of animal you spotted</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                    2
                  </span>
                  <span>Describe the animal&apos;s behavior and condition</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                    3
                  </span>
                  <span>Provide the exact location using GPS or address</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                    4
                  </span>
                  <span>Add any additional details in the description</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                    5
                  </span>
                  <span>Submit and track your report status</span>
                </li>
              </ol>
            </Card>

            {/* Risk Classification */}
            <Card className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Risk Classification</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-red-500" />
                  <span className="text-sm font-semibold text-foreground">High Risk</span>
                  <span className="text-xs text-muted-foreground">Aggressive behavior</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-amber-500" />
                  <span className="text-sm font-semibold text-foreground">Medium Risk</span>
                  <span className="text-xs text-muted-foreground">Injured animals</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-green-500" />
                  <span className="text-sm font-semibold text-foreground">Low Risk</span>
                  <span className="text-xs text-muted-foreground">Routine sightings</span>
                </div>
              </div>
            </Card>

            {/* Tips */}
            <Card className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Safety Tips</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Maintain safe distance from animals</li>
                <li>✓ Do not attempt to feed or provoke</li>
                <li>✓ Report immediately if aggressive</li>
                <li>✓ Provide clear location details</li>
                <li>✓ Include any identifying features</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
