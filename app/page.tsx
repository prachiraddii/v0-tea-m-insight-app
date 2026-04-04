'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { getUserSession } from '@/lib/storage';

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = getUserSession();
    setUser(session);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 flex items-center justify-center">
        <div className="animate-pulse text-2xl font-bold text-primary">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        {/* Navigation */}
        <nav className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-white/20 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                TeaM INSIGHT
              </h1>
              <Button
                onClick={() => router.push('/login')}
                className="bg-primary hover:bg-primary/90 text-white"
              >
                Sign In
              </Button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="relative min-h-screen flex items-center justify-center px-4">
          {/* Decorative background elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50 animate-pulse" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-50 animate-pulse" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            {/* Main heading */}
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Protecting Animals,{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Safeguarding Community
              </span>
            </h2>

            {/* Subheading */}
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
              TeaM INSIGHT is a comprehensive stray animal management system designed for hostels and institutions.
              Report sightings, track incidents, and manage animal welfare with intelligent risk assessment.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => router.push('/login')}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white font-semibold text-lg px-8 py-6"
              >
                Get Started
              </Button>
              <Button
                onClick={() => router.push('/login')}
                size="lg"
                variant="outline"
                className="border-primary/50 hover:border-primary text-foreground font-semibold text-lg px-8 py-6"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <section className="bg-white/50 dark:bg-slate-900/30 backdrop-blur-sm py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-bold text-center text-foreground mb-16">
              Key Features
            </h3>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Smart Risk Assessment',
                  description: 'AI-powered classification of animal behavior and risk levels',
                  icon: '🎯',
                },
                {
                  title: 'Location Tracking',
                  description: 'GPS-based mapping and heatmap visualization of animal sightings',
                  icon: '📍',
                },
                {
                  title: 'QR Code Scanner',
                  description: 'Scan animal QR codes to access complete health records and vaccination status',
                  icon: '📱',
                },
                {
                  title: 'Role-Based Access',
                  description: 'Customized dashboards for different user roles and responsibilities',
                  icon: '👥',
                },
                {
                  title: 'Incident Management',
                  description: 'Track and manage animal incidents from report to resolution',
                  icon: '📋',
                },
                {
                  title: 'Real-Time Analytics',
                  description: 'Comprehensive analytics and insights for better decision making',
                  icon: '📊',
                },
                {
                  title: 'Instant Notifications',
                  description: 'Get alerts and updates on critical animal incidents',
                  icon: '🔔',
                },
              ].map((feature, index) => (
                <Card
                  key={index}
                  className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-6 hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h4 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/20 bg-white/30 dark:bg-slate-900/30 backdrop-blur py-8 px-4">
          <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
            <p>&copy; 2024 TeaM INSIGHT. Protecting animals, one report at a time.</p>
          </div>
        </footer>
      </div>
    );
  }

  return null;
}
