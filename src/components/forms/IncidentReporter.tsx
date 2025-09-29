import React, { useState } from 'react';
import { TrafficAlert } from '@/types/traffic';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface IncidentReporterProps {
  onReportIncident: (incident: Omit<TrafficAlert, 'id' | 'timestamp' | 'latitude' | 'longitude' | 'source'>) => void;
}

export function IncidentReporter({ onReportIncident }: IncidentReporterProps) {
  const [type, setType] = useState<TrafficAlert['type']>('congestion');
  const [location, setLocation] = useState('');
  const [severity, setSeverity] = useState<TrafficAlert['severity']>('medium');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location || !description) {
      // Basic validation
      alert('Please fill out all fields.');
      return;
    }

    onReportIncident({ type, location, severity, description });

    // Reset form
    setLocation('');
    setDescription('');
    setSeverity('medium');
    setType('congestion');
  };

  return (
    <div className="bg-gray-800/50 p-8 rounded-xl border border-gray-700/60">
      <h2 className="text-2xl font-bold text-gray-100 mb-6">Report New Incident</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="type" className="block text-sm font-semibold text-gray-400 mb-2">Incident Type</label>
            <Select onValueChange={(value: TrafficAlert['type']) => setType(value)} defaultValue={type}>
              <SelectTrigger id="type" className="bg-gray-900/70 border-gray-700 text-gray-300"> 
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 text-gray-300 border-gray-700">
                <SelectItem value="accident">Accident</SelectItem>
                <SelectItem value="congestion">Congestion</SelectItem>
                <SelectItem value="roadwork">Roadwork</SelectItem>
                <SelectItem value="hazard">Hazard</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label htmlFor="severity" className="block text-sm font-semibold text-gray-400 mb-2">Severity</label>
            <Select onValueChange={(value: TrafficAlert['severity']) => setSeverity(value)} defaultValue={severity}>
              <SelectTrigger id="severity" className="bg-gray-900/70 border-gray-700 text-gray-300">
                <SelectValue placeholder="Select severity" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 text-gray-300 border-gray-700">
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-semibold text-gray-400 mb-2">Location</label>
          <Input 
            id="location" 
            value={location} 
            onChange={(e) => setLocation(e.target.value)} 
            placeholder="e.g., Main St & 1st Ave"
            className="bg-gray-900/70 border-gray-700 text-gray-300"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-gray-400 mb-2">Description</label>
          <Textarea 
            id="description" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Provide a brief description of the incident"
            rows={4}
            className="bg-gray-900/70 border-gray-700 text-gray-300"
          />
        </div>

        <Button type="submit" className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 text-base">
          Submit Report
        </Button>
      </form>
    </div>
  );
}
