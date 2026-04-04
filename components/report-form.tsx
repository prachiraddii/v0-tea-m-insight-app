'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { saveReport } from '@/lib/storage';
import { toast } from 'sonner';

const ANIMAL_TYPES = ['Dog', 'Cat', 'Monkey', 'Cow', 'Goat', 'Bird', 'Other'];

interface ReportFormProps {
  userRole: string;
  onReportSubmitted?: () => void;
}

export function ReportForm({ userRole, onReportSubmitted }: ReportFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    animalType: 'Dog',
    behavior: '',
    address: '',
    description: '',
    lat: 0,
    lng: 0,
  });
  const [mapOpen, setMapOpen] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const getCoordinates = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }));
          toast.success('Location captured successfully');
        },
        () => {
          toast.error('Unable to get your location');
        }
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.animalType || !formData.behavior || !formData.address || !formData.lat || !formData.lng) {
      toast.error('Please fill in all required fields and set a location');
      return;
    }

    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      saveReport({
        userRole,
        animalType: formData.animalType,
        behavior: formData.behavior,
        location: { lat: formData.lat, lng: formData.lng },
        address: formData.address,
        description: formData.description,
        status: 'pending',
      });

      toast.success('Report submitted successfully!');
      
      // Reset form
      setFormData({
        animalType: 'Dog',
        behavior: '',
        address: '',
        description: '',
        lat: 0,
        lng: 0,
      });

      onReportSubmitted?.();
    } catch (error) {
      toast.error('Failed to submit report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-white/20 p-8">
      <h2 className="text-2xl font-bold text-foreground mb-6">Report an Animal Incident</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Animal Type */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Animal Type <span className="text-primary">*</span>
          </label>
          <select
            value={formData.animalType}
            onChange={(e) => handleInputChange('animalType', e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-white/30 dark:border-white/10 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {ANIMAL_TYPES.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Behavior */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Behavior Observed <span className="text-primary">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g., Aggressive, Injured, Wandering..."
            value={formData.behavior}
            onChange={(e) => handleInputChange('behavior', e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-white/30 dark:border-white/10 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Location Section */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Location <span className="text-primary">*</span>
          </label>
          <div className="space-y-3">
            <Button
              type="button"
              onClick={getCoordinates}
              variant="outline"
              className="w-full text-foreground border-primary/30 hover:border-primary"
            >
              📍 Get Current Location
            </Button>
            {formData.lat !== 0 && formData.lng !== 0 && (
              <p className="text-xs text-muted-foreground">
                Coordinates set: ({formData.lat.toFixed(4)}, {formData.lng.toFixed(4)})
              </p>
            )}
            <Input
              placeholder="Enter address or location name"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              className="bg-white/50 dark:bg-slate-800/50 border-white/30 dark:border-white/10 backdrop-blur"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Additional Details
          </label>
          <textarea
            placeholder="Provide any additional information about the incident..."
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            rows={4}
            className="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-white/30 dark:border-white/10 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          {loading ? 'Submitting...' : 'Submit Report'}
        </Button>
      </form>
    </Card>
  );
}
