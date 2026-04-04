'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { NavigationHeader } from '@/components/navigation-header';
import { getUserSession } from '@/lib/storage';
import { getSampleQRCodes } from '@/lib/animal-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { QrCode, Search } from 'lucide-react';

export default function QRScannerPage() {
  const router = useRouter();
  const [qrInput, setQrInput] = useState('');
  const [loading, setLoading] = useState(false);

  const user = getUserSession();

  if (!user) {
    router.push('/login');
    return null;
  }

  const handleScan = (qrCode: string) => {
    if (!qrCode.trim()) {
      toast.error('Please enter or scan a QR code');
      return;
    }

    setLoading(true);
    // Simulate scanning delay
    setTimeout(() => {
      router.push(`/animal-details/${qrCode.trim()}`);
      setLoading(false);
    }, 500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQrInput(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleScan(qrInput);
    }
  };

  const sampleQRCodes = getSampleQRCodes();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5">
      <NavigationHeader userName={user.name} userRole={user.role} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Scanner Card */}
        <Card className="border border-primary/20 shadow-lg backdrop-blur-sm bg-white/80">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full">
                <QrCode className="w-12 h-12 text-primary" />
              </div>
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Scan Animal QR Code
            </CardTitle>
            <CardDescription className="text-lg mt-2">
              Use your device camera or enter the QR code ID to view animal details
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* QR Input Field */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-foreground">
                QR Code / Animal ID
              </label>
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Enter QR code or scan with device camera..."
                  value={qrInput}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  className="pl-12 h-12 text-base border-primary/30 focus:border-primary"
                  autoFocus
                />
                <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
              </div>
            </div>

            {/* Scan Button */}
            <Button
              onClick={() => handleScan(qrInput)}
              disabled={loading || !qrInput.trim()}
              className="w-full h-12 text-base font-semibold bg-gradient-to-r from-primary to-accent hover:opacity-90"
            >
              {loading ? 'Scanning...' : 'Scan & View Details'}
            </Button>

            {/* Info Box */}
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="text-sm text-foreground">
                💡 <span className="font-semibold">Tip:</span> You can use your device's camera to scan the QR code or manually enter the Animal ID below
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Sample QR Codes */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Available Animals</h2>
          <p className="text-muted-foreground mb-6">
            Click on any animal ID below to view their detailed information and health records
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sampleQRCodes.map((qrCode) => (
              <button
                key={qrCode}
                onClick={() => handleScan(qrCode)}
                className="p-4 bg-white/60 backdrop-blur-sm border border-primary/20 rounded-lg hover:border-primary hover:bg-white/80 transition-all duration-200 hover:shadow-lg group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
                    <QrCode className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {qrCode}
                    </p>
                    <p className="text-xs text-muted-foreground">Tap to view</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
