import { Vehicle, TrafficData, TrafficAlert } from '@/types/traffic';

// Generate random vehicle data
export const generateMockVehicles = (count: number): Vehicle[] => {
  const vehicleTypes: Vehicle['type'][] = ['car', 'truck', 'bus', 'motorcycle'];
  const vehicles: Vehicle[] = [];
  
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.5 + Math.random() * 2;
    
    vehicles.push({
      id: `vehicle-${i}`,
      x: Math.random() * 100,
      y: Math.random() * 100,
      speed,
      direction: {
        x: Math.cos(angle) * speed,
        y: Math.sin(angle) * speed,
      },
      type: vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)],
      lastUpdate: new Date(),
    });
  }
  
  return vehicles;
};

// Generate mock traffic density data
export const generateMockDensityData = (width: number, height: number, gridSize: number): TrafficData[] => {
  const data: TrafficData[] = [];
  const locations = [
    'Downtown', 'Financial District', 'Residential Area', 
    'Industrial Zone', 'Shopping District', 'University Area'
  ];
  
  const gridX = Math.ceil(width / gridSize);
  const gridY = Math.ceil(height / gridSize);
  
  for (let x = 0; x < gridX; x++) {
    for (let y = 0; y < gridY; y++) {
      // Create some hotspots with higher density
      const distanceFromCenter = Math.sqrt(
        Math.pow(x - gridX/2, 2) + 
        Math.pow(y - gridY/2, 2)
      );
      
      // Base value with some randomness
      let value = Math.random() * 30;
      
      // Add hotspots
      if (distanceFromCenter < gridX/3) {
        value += 30 + Math.random() * 40; // 30-70 in center
      } else if (distanceFromCenter < gridX/2) {
        value += 10 + Math.random() * 30; // 10-40 in middle
      }
      
      // Ensure value is between 0-100
      value = Math.max(0, Math.min(100, Math.round(value)));
      
      data.push({
        x: x * gridSize,
        y: y * gridSize,
        value,
        location: locations[Math.floor(Math.random() * locations.length)],
        timestamp: new Date(),
      });
    }
  }
  
  return data;
};

// Generate mock traffic alerts
export const generateMockAlerts = (count: number): TrafficAlert[] => {
    const alertTypes = ['accident', 'congestion', 'roadwork', 'hazard'] as const;
  const locations = [
    'Main Street', 'Highway 101', 'Downtown', 'Industrial Area', 'Residential Zone',
    'Oak Avenue', '5th Street', 'Riverside Drive', 'Park Lane', 'Market Street'
  ];
  const sources = ['CCTV-01', 'WazeUser-452', 'PoliceDispatch', 'PublicReport-99', 'Sensor-T78'];
  const descriptions = {
    accident: ['Multi-vehicle collision', 'Car crash reported', 'Accident with injuries', 'Fender bender'],
    congestion: ['Heavy traffic', 'Major delays', 'Standstill traffic', 'Bumper-to-bumper'],
    roadwork: ['Construction zone', 'Lane closure', 'Road repairs', 'Maintenance work'],
    hazard: ['Debris on road', 'Flooding', 'Fallen tree', 'Disabled vehicle'],
  };
  
  const alerts: TrafficAlert[] = [];
  
  for (let i = 0; i < count; i++) {
    const type = alertTypes[Math.floor(Math.random() * alertTypes.length)];
    const severity = Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low';
    
    alerts.push({
      id: `alert-${Date.now()}-${i}`,
      type,
      location: locations[Math.floor(Math.random() * locations.length)],
      timestamp: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000), // Within last 24h
      severity,
      description: descriptions[type][Math.floor(Math.random() * descriptions[type].length)],
      latitude: 34.0522 + (Math.random() - 0.5) * 0.1,
      longitude: -118.2437 + (Math.random() - 0.5) * 0.1,
      source: sources[Math.floor(Math.random() * sources.length)],
    });
  }
  
  return alerts;
};

// Generate traffic statistics
export const generateTimeSeriesData = (points: number, baseValue: number, variance: number) => {
  const data = [];
  let value = baseValue;
  for (let i = 0; i < points; i++) {
    const date = new Date(Date.now() - (points - i - 1) * 5000);
    value += (Math.random() - 0.5) * variance;
    if (value < 0) value = 0;
    data.push({ 
      time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), 
      value: Math.round(value) 
    });
  }
  return data;
};

// Generate traffic statistics
export const generateTrafficStats = () => ({
  totalVehicles: Math.floor(1200 + Math.random() * 300),
  avgSpeed: Math.floor(40 + Math.random() * 20),
  congestionLevel: ['Low', 'Moderate', 'High', 'Severe'][Math.floor(Math.random() * 4)],
  incidents: Math.floor(5 + Math.random() * 10),
  lastUpdated: new Date(),
});
