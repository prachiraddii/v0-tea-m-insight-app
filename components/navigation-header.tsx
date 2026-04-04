'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { clearUserSession } from '@/lib/storage';
import { toast } from 'sonner';

export function NavigationHeader({ userName, userRole }: { userName: string; userRole: string }) {
  const router = useRouter();

  const handleLogout = () => {
    clearUserSession();
    toast.success('Logged out successfully');
    router.push('/');
  };

  return (
    <nav className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              TeaM INSIGHT
            </h1>
            <span className="hidden sm:inline text-xs font-semibold bg-primary text-white px-3 py-1 rounded-full">
              {userRole}
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              onClick={() => router.push('/dashboard')}
              variant="ghost"
              size="sm"
              className="text-foreground hover:bg-primary/10"
            >
              Dashboard
            </Button>
            <Button
              onClick={() => router.push('/qr-scanner')}
              variant="ghost"
              size="sm"
              className="text-foreground hover:bg-accent/10"
            >
              Scan Animal
            </Button>
          </div>

          {/* User info and logout */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-foreground">{userName}</p>
              <p className="text-xs text-muted-foreground">{userRole}</p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="text-foreground"
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
