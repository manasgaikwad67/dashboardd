import { VehicleType } from '@/types/traffic';

export interface HighDensityArea {
  name: string;
  x: number; // grid x
  y: number; // grid y
  radius: number; // grid radius
  density: number; // 0-100
}

interface ManualData {
  vehicleCounts: Record<VehicleType, number>;
  highDensityAreas: HighDensityArea[];
  trafficFlow: {
    totalVehicles: number;
  };
  charts: {
    baseVehicleCount: number;
    baseAvgSpeed: number;
  };
  heatmap: {
    baseDensity: number;
  };
}

export const manualData: ManualData = {
  vehicleCounts: {
    car: 1000,
    truck: 220,
    bus: 80,
    motorcycle: 150,
  },
  trafficFlow: {
    totalVehicles: 75,
  },
  charts: {
    baseVehicleCount: 1450,
    baseAvgSpeed: 55,
  },
  heatmap: {
    baseDensity: 10,
  },
  highDensityAreas: [
    {
      name: 'Downtown Core',
      x: 15,
      y: 10,
      radius: 5,
      density: 85,
    },
    {
      name: 'Shopping District',
      x: 25,
      y: 20,
      radius: 4,
      density: 70,
    },
    {
      name: 'Highway Interchange',
      x: 5,
      y: 15,
      radius: 6,
      density: 90,
    },
  ],
};
