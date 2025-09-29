import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrafficAlert, TrafficStats } from '@/types/traffic';
import { manualData } from '@/lib/manualData';

interface AnalyticsDashboardProps {
  alerts: TrafficAlert[];
  stats: TrafficStats;
}

const COLORS = ['#38bdf8', '#34d399', '#facc15', '#f87171', '#818cf8'];

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="#fff" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontWeight="bold">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export function AnalyticsDashboard({ alerts, stats }: AnalyticsDashboardProps) {
  const alertTypeData = useMemo(() => {
    const counts = alerts.reduce((acc, alert) => {
      acc[alert.type] = (acc[alert.type] || 0) + 1;
      return acc;
    }, {} as Record<TrafficAlert['type'], number>);
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [alerts]);

  const vehicleTypeData = useMemo(() => {
    return Object.entries(manualData.vehicleCounts).map(([name, value]) => ({ name, value }));
  }, []);

  const summaryStats = [
    { name: 'Total Vehicles', value: stats.totalVehicles },
    { name: 'Average Speed', value: `${stats.avgSpeed} km/h` },
    { name: 'Congestion Level', value: stats.congestionLevel },
    { name: 'Total Incidents', value: stats.incidents },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {summaryStats.map((stat) => (
          <div key={stat.name} className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/60">
            <dt className="text-base font-semibold text-gray-400">{stat.name}</dt>
            <dd className="mt-1 text-3xl font-bold tracking-tight text-white">{stat.value}</dd>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/60">
          <h3 className="text-lg font-semibold text-gray-200 mb-4">Alert Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={alertTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={110}
                fill="#8884d8"
                dataKey="value"
              >
                {alertTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke={''} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: 'rgba(31, 41, 55, 0.8)', backdropFilter: 'blur(4px)', border: '1px solid #4b5563', borderRadius: '0.75rem', color: '#d1d5db' }} />
              <Legend iconType="circle" formatter={(value) => <span className="text-gray-300">{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/60">
          <h3 className="text-lg font-semibold text-gray-200 mb-4">Vehicle Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={vehicleTypeData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <XAxis type="number" tick={{ fontSize: 12, fill: '#9ca3af' }} stroke="#4b5563" />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#9ca3af' }} stroke="#4b5563" width={80} />
              <Tooltip contentStyle={{ background: 'rgba(31, 41, 55, 0.8)', backdropFilter: 'blur(4px)', border: '1px solid #4b5563', borderRadius: '0.75rem', color: '#d1d5db' }} cursor={{ fill: 'rgba(107, 114, 128, 0.2)' }} />
              <Legend iconType="square" formatter={(value) => <span className="text-gray-300">{value}</span>} />
              <Bar dataKey="value" fill="#38bdf8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
