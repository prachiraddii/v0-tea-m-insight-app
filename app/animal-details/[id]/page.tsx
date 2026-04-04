'use client';

import { useRouter, useParams } from 'next/navigation';
import { NavigationHeader } from '@/components/navigation-header';
import { getUserSession } from '@/lib/storage';
import { getAnimalByQRCode } from '@/lib/animal-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

interface AnimalDetailsPageProps {
  params: {
    id: string;
  };
}

export default function AnimalDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const animalId = params.id as string;

  const [animal, setAnimal] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const user = getUserSession();

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    // Get animal details
    const animalData = getAnimalByQRCode(animalId);
    if (animalData) {
      setAnimal(animalData);
    }
    setLoading(false);
  }, [animalId, user, router]);

  if (!user) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-primary/5">
        <NavigationHeader userName={user.name} userRole={user.role} />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="animate-pulse text-2xl font-bold text-primary">Loading...</div>
        </div>
      </div>
    );
  }

  if (!animal) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-primary/5">
        <NavigationHeader userName={user.name} userRole={user.role} />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Button
            onClick={() => router.back()}
            variant="outline"
            className="mb-8 text-foreground border-primary/30"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>

          <Card className="border border-red-500/30 bg-red-50/50 dark:bg-red-950/20">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-red-700 dark:text-red-400">Animal Not Found</h3>
                  <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                    The animal with ID "{animalId}" could not be found in the system.
                  </p>
                  <Button
                    onClick={() => router.push('/qr-scanner')}
                    className="mt-4 bg-red-600 hover:bg-red-700"
                  >
                    Try Another QR Code
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle2 className="w-6 h-6 text-green-500" />;
      case 'injured':
        return <AlertCircle className="w-6 h-6 text-yellow-500" />;
      case 'sick':
        return <AlertCircle className="w-6 h-6 text-orange-500" />;
      case 'under-treatment':
        return <Clock className="w-6 h-6 text-blue-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'injured':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'sick':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300';
      case 'under-treatment':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5">
      <NavigationHeader userName={user.name} userRole={user.role} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Button
          onClick={() => router.back()}
          variant="outline"
          className="mb-8 text-foreground border-primary/30"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Go Back
        </Button>

        {/* Header Card */}
        <Card className="border border-primary/20 shadow-lg backdrop-blur-sm bg-white/80 mb-8">
          <CardContent className="pt-8">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div className="flex-1 min-w-[250px]">
                <div className="flex items-center gap-3 mb-4">
                  <h1 className="text-4xl font-bold text-foreground">{animal.name}</h1>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5">
                    {getStatusIcon(animal.status)}
                    <span className={`font-semibold text-sm capitalize ${getStatusColor(animal.status)}`}>
                      {animal.status.replace('-', ' ')}
                    </span>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground mb-6">
                  {animal.breed} • {animal.species} • {animal.age}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Location
                    </p>
                    <p className="text-lg font-semibold text-foreground">{animal.location}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Animal ID
                    </p>
                    <p className="text-lg font-semibold text-primary font-mono">{animal.qrCode}</p>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 min-w-[200px]">
                <div className="p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-primary/20">
                  <p className="text-xs font-semibold text-muted-foreground mb-1">Weight</p>
                  <p className="text-2xl font-bold text-primary">{animal.weight}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-primary/20">
                  <p className="text-xs font-semibold text-muted-foreground mb-1">Color</p>
                  <p className="text-sm font-semibold text-foreground">{animal.color}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Vaccination Status */}
        <Card className="border border-primary/20 shadow-lg backdrop-blur-sm bg-white/80 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-primary" />
              Vaccination Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-muted-foreground mb-2">Vaccination Status</p>
                <div className="flex items-center gap-3">
                  {animal.vaccinated ? (
                    <>
                      <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-full">
                        <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="font-semibold text-green-700 dark:text-green-300">
                        Up to Date
                      </span>
                    </>
                  ) : (
                    <>
                      <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-full">
                        <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                      </div>
                      <span className="font-semibold text-red-700 dark:text-red-300">
                        Not Vaccinated
                      </span>
                    </>
                  )}
                </div>
              </div>

              {animal.vaccineType && (
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Vaccine Type</p>
                  <p className="font-semibold text-foreground">{animal.vaccineType}</p>
                </div>
              )}

              {animal.lastVaccineDate && (
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Last Vaccination</p>
                  <p className="font-semibold text-foreground">{animal.lastVaccineDate}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Health Records */}
        <Card className="border border-primary/20 shadow-lg backdrop-blur-sm bg-white/80 mb-8">
          <CardHeader>
            <CardTitle>Health Records</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-muted-foreground mb-2">Last Checkup</p>
                <p className="font-semibold text-foreground">
                  {animal.lastCheckup || 'No checkup recorded'}
                </p>
              </div>

              {animal.microchipId && (
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Microchip ID</p>
                  <p className="font-semibold text-foreground font-mono">{animal.microchipId}</p>
                </div>
              )}

              <div>
                <p className="text-sm font-semibold text-muted-foreground mb-2">Date Added to System</p>
                <p className="font-semibold text-foreground">{animal.dateAdded}</p>
              </div>
            </div>

            <div className="border-t border-primary/20 pt-6">
              <p className="text-sm font-semibold text-muted-foreground mb-3">Medical History</p>
              <p className="text-foreground leading-relaxed bg-primary/5 p-4 rounded-lg border border-primary/20">
                {animal.medicalHistory}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Behavior & Characteristics */}
        <Card className="border border-primary/20 shadow-lg backdrop-blur-sm bg-white/80 mb-8">
          <CardHeader>
            <CardTitle>Behavior & Characteristics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="text-sm font-semibold text-muted-foreground mb-3">Behavior Notes</p>
              <p className="text-foreground leading-relaxed bg-primary/5 p-4 rounded-lg border border-primary/20">
                {animal.behavior}
              </p>
            </div>

            {animal.notes && (
              <div className="border-t border-primary/20 pt-6">
                <p className="text-sm font-semibold text-muted-foreground mb-3">Additional Notes</p>
                <p className="text-foreground leading-relaxed bg-accent/5 p-4 rounded-lg border border-accent/20">
                  {animal.notes}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4 flex-wrap">
          <Button
            onClick={() => router.push('/qr-scanner')}
            className="flex-1 h-12 bg-gradient-to-r from-primary to-accent hover:opacity-90"
          >
            Scan Another Animal
          </Button>
          <Button
            onClick={() => router.push('/dashboard')}
            variant="outline"
            className="flex-1 h-12 border-primary/30 text-foreground"
          >
            Go to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
