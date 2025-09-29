import React, { useEffect, useRef } from 'react';
import { manualData } from '@/lib/manualData';
import * as d3 from 'd3';

interface Vehicle {
  id: string;
  x: number;
  y: number;
  speed: number;
  direction: { x: number; y: number };
  type: 'car' | 'truck' | 'bus' | 'motorcycle';
}

interface TrafficFlowProps {}

const TrafficFlow: React.FC<TrafficFlowProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = React.useState({ width: 800, height: 500 });
  const vehicleCount = manualData.trafficFlow.totalVehicles;
  const [vehicles, setVehicles] = React.useState<Vehicle[]>([]);
  const [selectedVehicle, setSelectedVehicle] = React.useState<Vehicle | null>(null);
  const pathsRef = useRef<{ [key: string]: { x: number; y: number }[] }>({});

  useEffect(() => {
    const resizeObserver = new ResizeObserver(entries => {
      if (entries[0]) {
        const { width, height } = entries[0].contentRect;
        setDimensions({ width, height });
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, []);

  // Initialize vehicles
  useEffect(() => {
    const { width, height } = dimensions;
    const newVehicles: Vehicle[] = [];
    const vehicleTypes: Vehicle['type'][] = ['car', 'truck', 'bus', 'motorcycle'];
    
    for (let i = 0; i < vehicleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.5 + Math.random() * 2;
      
      newVehicles.push({
        id: `vehicle-${i}`,
        x: Math.random() * width,
        y: Math.random() * height,
        speed,
        direction: {
          x: Math.cos(angle) * speed,
          y: Math.sin(angle) * speed,
        },
        type: vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)],
      });
      
      pathsRef.current[`vehicle-${i}`] = [];
    }
    
    setVehicles(newVehicles);
  }, [dimensions, vehicleCount]);


  // Draw vehicles and paths
  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    
    const pathLines = svg.selectAll<SVGPathElement, Vehicle>('.vehicle-path').data(vehicles, d => d.id);
    pathLines.exit().remove();
    pathLines.enter().append('path').attr('class', 'vehicle-path').attr('stroke', 'rgba(0, 0, 0, 0.1)').attr('fill', 'none').attr('stroke-width', 1.5)
      .merge(pathLines)
      .attr('d', d => {
        const path = pathsRef.current[d.id] || [];
        if (path.length < 2) return '';
        return d3.line()(path.map(p => [p.x, p.y])) || '';
      });
    
    const vehicleGroups = svg.selectAll<SVGGElement, Vehicle>('.vehicle-group').data(vehicles, d => d.id);
    vehicleGroups.exit().remove();
    const vehicleGroupsEnter = vehicleGroups.enter().append('g').attr('class', 'vehicle-group').on('mouseover', (_, d) => setSelectedVehicle(d)).on('mouseout', () => setSelectedVehicle(null));
    
    vehicleGroupsEnter.append('rect').attr('class', 'vehicle').attr('width', d => (d.type === 'truck' || d.type === 'bus' ? 12 : 8)).attr('height', d => (d.type === 'truck' || d.type === 'bus' ? 6 : 4)).attr('rx', 1).attr('ry', 1).attr('x', d => (d.type === 'truck' || d.type === 'bus' ? -6 : -4)).attr('y', d => (d.type === 'truck' || d.type === 'bus' ? -3 : -2));
    
    vehicleGroupsEnter.append('text').attr('class', 'vehicle-type').attr('text-anchor', 'middle').attr('dy', '0.35em').attr('y', -10).text(d => ({ car: '🚗', truck: '🚚', bus: '🚌', motorcycle: '🏍️' }[d.type] || ''));
    
    vehicleGroups.merge(vehicleGroupsEnter).attr('transform', d => `translate(${d.x},${d.y}) rotate(${Math.atan2(d.direction.y, d.direction.x) * 180 / Math.PI})`);
    
    vehicleGroups.select('.vehicle').attr('fill', d => {
      const speed = Math.min(1, Math.max(0, (d.speed - 0.5) / 2));
      return `rgb(${Math.round(255 * speed)}, ${Math.round(255 * (1 - speed))}, 0)`;
    });
  }, [vehicles]);


  const { width, height } = dimensions;

  return (
    <div className="relative flex flex-col h-full">
      <div className="flex justify-between items-center mb-4 shrink-0">
        <h3 className="text-lg font-semibold text-gray-200">Real-time Traffic Flow</h3>
        <div className="text-sm text-gray-400 font-medium">{vehicles.length} vehicles</div>
      </div>
      
      <div ref={containerRef} className="relative bg-gray-900/70 rounded-lg grow border border-gray-700/60">
        <svg ref={svgRef} width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="w-full h-full">
          <rect x="0" y={height * 0.3} width={width} height="5" fill="#4b5563" />
          <rect x={width * 0.4} y="0" width="5" height={height} fill="#4b5563" />
          <rect x="0" y={height * 0.7} width={width} height="5" fill="#4b5563" />
          <rect x={width * 0.6} y="0" width="5" height={height} fill="#4b5563" />
          
          {[...Array(15)].map((_, i) => <rect key={`h1-${i}`} x={i * (width / 15)} y={height * 0.3 + 1.5} width={width / 30} height="2" fill="#6b7280" />)}
          {[...Array(15)].map((_, i) => <rect key={`h2-${i}`} x={i * (width / 15)} y={height * 0.7 + 1.5} width={width / 30} height="2" fill="#6b7280" />)}
          {[...Array(10)].map((_, i) => <rect key={`v1-${i}`} x={width * 0.4 + 1.5} y={i * (height / 10)} width="2" height={height / 20} fill="#6b7280" />)}
          {[...Array(10)].map((_, i) => <rect key={`v2-${i}`} x={width * 0.6 + 1.5} y={i * (height / 10)} width="2" height={height / 20} fill="#6b7280" />)}
        </svg>
        
        {selectedVehicle && (
          <div className="absolute bg-gray-800/80 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-gray-700/60 z-50 pointer-events-none text-gray-300" style={{ left: `${Math.min(selectedVehicle.x + 20, width - 200)}px`, top: `${Math.min(selectedVehicle.y + 20, height - 100)}px`, minWidth: '200px' }}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{{ car: '🚗', truck: '🚚', bus: '🚌', motorcycle: '🏍️' }[selectedVehicle.type]}</span>
              <div>
                <div className="font-bold capitalize text-white">{selectedVehicle.type}</div>
                <div className="text-xs text-gray-400">ID: {selectedVehicle.id}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm mt-3">
              <div className="text-gray-400">Speed:</div><div className="font-medium text-gray-200">{(selectedVehicle.speed * 30).toFixed(1)} km/h</div>
              <div className="text-gray-400">Position:</div><div className="font-medium text-gray-200">{Math.round(selectedVehicle.x)}, {Math.round(selectedVehicle.y)}</div>
              <div className="text-gray-400">Direction:</div><div className="font-medium text-gray-200">{Math.round(Math.atan2(selectedVehicle.direction.y, selectedVehicle.direction.x) * 180 / Math.PI)}°</div>
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-3 flex justify-end items-center space-x-4 text-xs text-gray-400 shrink-0">
        <span>Speed Key:</span>
        <div className="flex items-center space-x-1.5"><div className="w-3 h-3 rounded-full bg-green-500"></div><span>Slow</span></div>
        <div className="flex items-center space-x-1.5"><div className="w-3 h-3 rounded-full bg-yellow-500"></div><span>Medium</span></div>
        <div className="flex items-center space-x-1.5"><div className="w-3 h-3 rounded-full bg-red-500"></div><span>Fast</span></div>
      </div>
    </div>
  );
};

export default TrafficFlow;
