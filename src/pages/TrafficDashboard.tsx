import React, { useState, useEffect } from 'react';
import { LayoutDashboard, AlertCircle, BarChart3, Settings, Menu, X, MessageSquarePlus } from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';
import { AlertSystem } from '@/components/alerts/AlertSystem';
import DensityHeatmap from '@/components/traffic/DensityHeatmap';
import TrafficFlow from '@/components/traffic/TrafficFlow';
import TrafficSignalController from '@/components/traffic/TrafficSignalController';
import { StatsChart } from '@/components/traffic/StatsChart';
import { generateTimeSeriesData, generateMockAlerts, generateTrafficStats } from '@/lib/mockData';
import { manualData } from '@/lib/manualData';
import { TrafficAlert, TrafficStats } from '@/types/traffic';
import { IncidentReporter } from '@/components/forms/IncidentReporter';
import { AnalyticsDashboard } from '@/components/analytics/AnalyticsDashboard';

const TrafficDashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('signals');
  const [alerts, setAlerts] = useState<TrafficAlert[]>([]);
  const [vehicleData, setVehicleData] = useState<{ time: string; value: number }[]>([]);
  const [speedData, setSpeedData] = useState<{ time: string; value: number }[]>([]);
  const [stats, setStats] = useState<TrafficStats | null>(null);

  useEffect(() => {
    // Initial data for charts and alerts
    setVehicleData(generateTimeSeriesData(20, manualData.charts.baseVehicleCount, 50));
    setSpeedData(generateTimeSeriesData(20, manualData.charts.baseAvgSpeed, 5));
    const initialAlerts = generateMockAlerts(15);
    setAlerts(initialAlerts.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()));
    setStats(generateTrafficStats());

  }, []);

  const handleReportIncident = (incident: Omit<TrafficAlert, 'id' | 'timestamp' | 'latitude' | 'longitude' | 'source'>) => {
    const newAlert: TrafficAlert = {
      ...incident,
      id: `report-${Date.now()}`,
      timestamp: new Date(),
      latitude: 34.0522 + (Math.random() - 0.5) * 0.2, // Randomize coords near a central point
      longitude: -118.2437 + (Math.random() - 0.5) * 0.2,
      source: 'UserReport',
    };
    setAlerts(prev => [newAlert, ...prev].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()));
    toast.success('Incident reported successfully!');
    setActiveTab('alerts'); // Switch to alerts tab to see the new report
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-300 font-inter">
      <Toaster position="top-right" toastOptions={{ style: { background: '#2d3748', color: '#e2e8f0' } }} />

      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div 
        className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-white/90 backdrop-blur-xl border-r border-gray-200 text-gray-700 transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-0`}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-20 items-center justify-between px-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center ring-1 ring-inset ring-blue-200">
                <LayoutDashboard className="h-5 w-5 text-blue-600" />
              </div>
              <span className="text-xl font-bold text-gray-900">TrafficPro</span>
            </div>
            <button 
              className="lg:hidden text-gray-500 hover:text-gray-700"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <nav className="mt-6 flex-1 px-4 space-y-2">
            {[ 
              { id: 'signals', label: 'Traffic Signals', icon: LayoutDashboard },
              { id: 'overview', label: 'Overview', icon: LayoutDashboard },
              { id: 'alerts', label: 'Alerts', icon: AlertCircle },
              { id: 'analytics', label: 'Analytics', icon: BarChart3 },
              { id: 'report', label: 'Report Incident', icon: MessageSquarePlus },
              { id: 'settings', label: 'Settings', icon: Settings }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`group flex w-full items-center rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors duration-200 ${activeTab === item.id ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}
              >
                <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.id === 'alerts' && alerts.length > 0 && (
                  <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                    {alerts.length}
                  </span>
                )}
              </button>
            ))}
          </nav>
          
          <div className="border-t border-gray-700/60 p-4">
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center ring-1 ring-blue-200">
                <span className="text-lg font-medium text-blue-600">AD</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-semibold text-gray-900">Admin User</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="sticky top-0 z-10 flex h-20 flex-shrink-0 bg-white/80 backdrop-blur-xl border-b border-gray-200">
          <button
            type="button"
            className="border-r border-gray-200 px-4 text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
          
          <div className="flex flex-1 justify-between px-6">
            <div className="flex flex-1 items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </h1>
            </div>
            
            <div className="ml-4 flex items-center md:ml-6">
              <AlertSystem alerts={alerts} setAlerts={setAlerts} setActiveTab={setActiveTab} />
              <div className="relative ml-4">
                <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm ring-1 ring-gray-200 hover:ring-blue-500 transition-all">
                  <span className="sr-only">Open user menu</span>
                  <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-600">AD</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-screen-2xl p-6 space-y-6">
            {activeTab === 'signals' && (
              <div className="rounded-xl bg-gray-800/50 p-6 border border-gray-700/60">
                <TrafficSignalController />
              </div>
            )}
            
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <StatsChart data={vehicleData} title="Vehicle Count" color="#38bdf8" dataKey="value" unit="" />
                  <StatsChart data={speedData} title="Average Speed" color="#34d399" dataKey="value" unit=" km/h" />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" style={{height: 'calc(100vh - 22rem)'}}>
                  <div className="lg:col-span-2 rounded-xl bg-gray-800/50 p-4 border border-gray-700/60">
                    <TrafficFlow />
                  </div>
                  <div className="lg:col-span-1 rounded-xl bg-gray-800/50 p-4 border border-gray-700/60">
                    <DensityHeatmap />
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'alerts' && (
              <div className="rounded-xl bg-gray-800/50 p-6 border border-gray-700/60">
                <h2 className="text-xl font-bold text-gray-100">Alerts & Notifications</h2>
                <p className="mt-1 text-sm text-gray-400">View and manage traffic alerts and notifications.</p>
                <AlertSystem alerts={alerts} setAlerts={setAlerts} isPageVersion setActiveTab={setActiveTab} />
              </div>
            )}
            
            {activeTab === 'analytics' && (
              <div className="rounded-xl bg-gray-800/50 p-6 border border-gray-700/60">
                <h2 className="text-xl font-bold text-gray-100 mb-4">Traffic Analytics</h2>
                {stats && <AnalyticsDashboard alerts={alerts} stats={stats} />}
              </div>
            )}
            
            {activeTab === 'settings' && (
              <div className="space-y-6">
                {/* Header */}
                <div className="rounded-xl bg-white p-6 border border-gray-200 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
                  <p className="mt-1 text-sm text-gray-500">Manage your dashboard settings and preferences.</p>
                </div>

                {/* Theme Settings */}
                <div className="rounded-xl bg-white p-6 border border-gray-200 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Appearance</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Theme</p>
                        <p className="text-sm text-gray-500">Customize how the dashboard looks</p>
                      </div>
                      <select className="mt-1 block w-40 rounded-md border border-gray-300 py-2 pl-3 pr-10 text-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500">
                        <option>Light</option>
                        <option>Dark</option>
                        <option>System</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Density</p>
                        <p className="text-sm text-gray-500">Adjust the spacing and sizing of elements</p>
                      </div>
                      <select className="mt-1 block w-40 rounded-md border border-gray-300 py-2 pl-3 pr-10 text-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500">
                        <option>Comfortable</option>
                        <option>Compact</option>
                        <option>Spacious</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Notification Settings */}
                <div className="rounded-xl bg-white p-6 border border-gray-200 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="flex h-6 items-center">
                        <input
                          id="email-notifications"
                          name="email-notifications"
                          type="checkbox"
                          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          defaultChecked
                        />
                      </div>
                      <div className="ml-3">
                        <label htmlFor="email-notifications" className="text-sm font-medium text-gray-900">Email notifications</label>
                        <p className="text-sm text-gray-500">Get notified about important updates via email</p>
                      </div>
                    </div>
                    <div className="flex items-start pt-4 border-t border-gray-100">
                      <div className="flex h-6 items-center">
                        <input
                          id="push-notifications"
                          name="push-notifications"
                          type="checkbox"
                          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          defaultChecked
                        />
                      </div>
                      <div className="ml-3">
                        <label htmlFor="push-notifications" className="text-sm font-medium text-gray-900">Push notifications</label>
                        <p className="text-sm text-gray-500">Receive real-time alerts on your device</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* System Settings */}
                <div className="rounded-xl bg-white p-6 border border-gray-200 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">System</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Auto-refresh</p>
                        <p className="text-sm text-gray-500">Automatically refresh dashboard data</p>
                      </div>
                      <select className="mt-1 block w-40 rounded-md border border-gray-300 py-2 pl-3 pr-10 text-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500">
                        <option>30 seconds</option>
                        <option>1 minute</option>
                        <option>5 minutes</option>
                        <option>15 minutes</option>
                        <option>Never</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Data retention</p>
                        <p className="text-sm text-gray-500">How long to keep historical data</p>
                      </div>
                      <select className="mt-1 block w-40 rounded-md border border-gray-300 py-2 pl-3 pr-10 text-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500">
                        <option>30 days</option>
                        <option>90 days</option>
                        <option>1 year</option>
                        <option>Forever</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="rounded-xl border border-red-200 bg-red-50 p-6">
                  <h3 className="text-lg font-semibold text-red-800 mb-4">Danger Zone</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-red-800">Reset all settings</p>
                        <p className="text-sm text-red-700">Reset all settings to their default values</p>
                      </div>
                      <button className="inline-flex items-center rounded-md border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-700 shadow-sm hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">
                        Reset
                      </button>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-red-100">
                      <div>
                        <p className="text-sm font-medium text-red-800">Delete account</p>
                        <p className="text-sm text-red-700">Permanently delete your account and all data</p>
                      </div>
                      <button className="inline-flex items-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'report' && (
              <div className="max-w-2xl mx-auto">
                <IncidentReporter onReportIncident={handleReportIncident} />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default TrafficDashboard;
