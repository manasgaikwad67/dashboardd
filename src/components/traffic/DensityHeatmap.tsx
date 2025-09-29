import React, { useEffect, useRef } from 'react';
import { manualData } from '@/lib/manualData';
import * as d3 from 'd3';

interface TrafficData {
  x: number;
  y: number;
  value: number;
  location: string;
  timestamp: Date;
}

interface DensityHeatmapProps {
  gridSize?: number;
}

const DensityHeatmap: React.FC<DensityHeatmapProps> = ({ gridSize = 20 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = React.useState({ width: 600, height: 400 });
  const [data, setData] = React.useState<TrafficData[]>([]);
  const [tooltip, setTooltip] = React.useState<{
    visible: boolean;
    x: number;
    y: number;
    data: TrafficData | null;
  }>({ visible: false, x: 0, y: 0, data: null });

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

  // Generate mock data
  useEffect(() => {
    const { width, height } = dimensions;
    const generateData = () => {
      const newData: TrafficData[] = [];
      const gridXCount = Math.ceil(width / gridSize);
      const gridYCount = Math.ceil(height / gridSize);

      for (let y = 0; y < gridYCount; y++) {
        for (let x = 0; x < gridXCount; x++) {
          let value = Math.random() * manualData.heatmap.baseDensity;
          let location = 'Low Traffic Zone';

          for (const area of manualData.highDensityAreas) {
            const distance = Math.sqrt(Math.pow(x - area.x, 2) + Math.pow(y - area.y, 2));
            if (distance < area.radius) {
              const intensity = 1 - (distance / area.radius);
              value = Math.max(value, area.density * intensity + (Math.random() - 0.5) * 10);
              location = area.name;
            }
          }

          newData.push({
            x: x,
            y: y,
            value: Math.max(0, Math.min(100, value)),
            location: location,
            timestamp: new Date(),
          });
        }
      }
      setData(newData);
    };

    generateData();
  }, [dimensions, gridSize]);

  // Draw heatmap
  useEffect(() => {
    const { width, height } = dimensions;
    if (!svgRef.current || data.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const colorScale = d3.scaleSequential(d3.interpolateInferno).domain([0, 100]);

    svg.selectAll('rect').data(data).enter().append('rect')
      .attr('x', (d) => d.x * gridSize)
      .attr('y', (d) => d.y * gridSize)
      .attr('width', gridSize - 1)
      .attr('height', gridSize - 1)
      .style('fill', (d) => colorScale(d.value))
      .style('opacity', (d) => 0.3 + d.value / 150)
      .on('mouseover', (event, d) => setTooltip({ visible: true, x: event.pageX, y: event.pageY, data: d }))
      .on('mouseout', () => setTooltip({ ...tooltip, visible: false }));

    const legendWidth = 200;
    const legend = svg.append('g').attr('class', 'legend').attr('transform', `translate(${width - legendWidth - 10}, 10)`);
    const defs = svg.append('defs');
    const linearGradient = defs.append('linearGradient').attr('id', 'legend-gradient').attr('x1', '0%').attr('y1', '0%').attr('x2', '100%').attr('y2', '0%');
    linearGradient.selectAll('stop').data(d3.range(0, 1.01, 0.25).map(t => ({ offset: `${t * 100}%`, color: d3.interpolateInferno(t) }))).enter().append('stop').attr('offset', d => d.offset).attr('stop-color', d => d.color);
    legend.append('rect').attr('width', legendWidth).attr('height', 20).style('fill', 'url(#legend-gradient)');
    legend.append('text').attr('class', 'legend-label').attr('x', 0).attr('y', -5).text('Vehicle Density').attr('fill', '#ffffff');
    legend.append('text').attr('class', 'legend-min').attr('x', 0).attr('y', 20 + 15).text('Low').attr('fill', '#ffffff');
    legend.append('text').attr('class', 'legend-max').attr('x', legendWidth - 25).attr('y', 20 + 15).text('High').attr('fill', '#ffffff');
  }, [data, dimensions, gridSize, tooltip]);

  return (
    <div className="relative flex flex-col h-full">
      <h3 className="text-lg font-semibold text-white mb-4 shrink-0">Vehicle Density Heatmap</h3>
      <div ref={containerRef} className="bg-gray-900/70 rounded-lg grow border border-gray-700/60 p-1">
        <svg ref={svgRef} width={dimensions.width} height={dimensions.height} className="w-full h-full rounded-md" />
        {tooltip.visible && tooltip.data && (
          <div className="absolute bg-gray-800/80 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-gray-700/60 z-50 pointer-events-none text-gray-300" style={{ left: `${tooltip.x + 10}px`, top: `${tooltip.y + 10}px`, minWidth: '200px' }}>
            <div className="font-bold text-white">{tooltip.data.location}</div>
            <div className="text-sm text-gray-300 mt-1">
              Density: <span className="font-semibold text-white">{Math.round(tooltip.data.value)}%</span>
            </div>
            <div className="text-xs text-gray-500 mt-2 border-t pt-1 border-gray-600">
              {tooltip.data.timestamp.toLocaleTimeString()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DensityHeatmap;
