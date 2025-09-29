export type VehicleType = 'car' | 'truck' | 'bus' | 'motorcycle';

export interface Vehicle {
  id: string;
  x: number;
  y: number;
  speed: number;
  direction: {
    x: number;
    y: number;
  };
  type: VehicleType;
  lastUpdate: Date;
}

export interface TrafficData {
  x: number;
  y: number;
  value: number;
  location: string;
  timestamp: Date;
}

export interface TrafficAlert {
  id: string;
  type: 'accident' | 'congestion' | 'roadwork' | 'hazard';
  location: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high';
  description: string;
  latitude: number;
  longitude: number;
  source: string;
}

export interface TrafficStats {
  totalVehicles: number;
  avgSpeed: number;
  congestionLevel: string;
  incidents: number;
  lastUpdated: Date;
}

export interface CameraFeed {
  id: string;
  title: string;
  location: string;
  isActive: boolean;
  lastUpdated: Date;
  vehicleCount: number;
}

export interface TrafficFlowData {
  timestamp: Date;
  vehicleCount: number;
  avgSpeed: number;
  congestionLevel: number;
}
