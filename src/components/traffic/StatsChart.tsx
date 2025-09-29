import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useMemo } from 'react';

interface StatsChartProps {
  data: { time: string; value: number }[];
  title: string;
  color: string;
  dataKey: string;
  unit: string;
}

export function StatsChart({ data, title, color, dataKey, unit }: StatsChartProps) {
  const latestValue = useMemo(() => {
    if (data.length === 0) return 0;
    return data[data.length - 1].value;
  }, [data]);

  return (
    <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/60 h-full flex flex-col">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-base font-semibold text-gray-400">{title}</h3>
          <p className="text-3xl font-bold text-white mt-1">{latestValue}{unit}</p>
        </div>
      </div>
      <div className="flex-grow mt-4 -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} vertical={false} stroke="#4b5563" />
            <XAxis 
              dataKey="time" 
              tick={{ fontSize: 12, fill: '#9ca3af' }} 
              axisLine={false} 
              tickLine={false} 
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#9ca3af' }} 
              axisLine={false} 
              tickLine={false} 
              domain={['dataMin - 10', 'dataMax + 10']}
            />
            <Tooltip
              contentStyle={{ 
                background: 'rgba(31, 41, 55, 0.8)',
                backdropFilter: 'blur(4px)',
                border: '1px solid #4b5563',
                borderRadius: '0.75rem',
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.2), 0 4px 6px -4px rgb(0 0 0 / 0.2)',
                padding: '8px 12px',
              }}
              labelStyle={{ fontWeight: 'bold', color: '#f3f4f6' }}
              itemStyle={{ color: color, fontWeight: '500' }}
            />
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              strokeWidth={3}
              dot={false} 
              activeDot={{ r: 8, strokeWidth: 2, fill: '#1f2937', stroke: color }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
