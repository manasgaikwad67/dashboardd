import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, MapPin, Filter, ChevronsUp, ChevronsRight, ChevronsDown } from 'lucide-react';
import { TrafficAlert } from '@/types/traffic';

interface AlertSystemProps {
  alerts: TrafficAlert[];
  setAlerts: React.Dispatch<React.SetStateAction<TrafficAlert[]>>;
  isPageVersion?: boolean;
  setActiveTab: (tab: string) => void;
}

export function AlertSystem({ alerts, setAlerts, isPageVersion = false, setActiveTab }: AlertSystemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | TrafficAlert['type']>('all');

  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const getSeverityStyles = (severity: TrafficAlert['severity']) => {
    switch (severity) {
      case 'high': return { text: 'text-red-400', bg: 'bg-red-500/20', icon: <ChevronsUp size={16} /> };
      case 'medium': return { text: 'text-amber-400', bg: 'bg-amber-500/20', icon: <ChevronsRight size={16} /> };
      case 'low': return { text: 'text-sky-400', bg: 'bg-sky-500/20', icon: <ChevronsDown size={16} /> };
      default: return { text: 'text-gray-400', bg: 'bg-gray-500/20', icon: <ChevronsRight size={16} /> };
    }
  };

  const filteredAlerts = useMemo(() => 
    alerts.filter(alert => filter === 'all' || alert.type === filter),
    [alerts, filter]
  );

  const alertCounts = useMemo(() => alerts.reduce((acc, alert) => {
    acc[alert.severity] = (acc[alert.severity] || 0) + 1;
    return acc;
  }, {} as Record<TrafficAlert['severity'], number>), [alerts]);

  const renderAlert = (alert: TrafficAlert) => {
    const severityStyles = getSeverityStyles(alert.severity);
    return (
      <div key={alert.id} className={`p-4 border-b border-gray-700/60 hover:bg-gray-700/40 transition-colors duration-150`}>
        <div className="flex items-start space-x-4">
          <div className={`mt-1 w-6 h-6 flex items-center justify-center shrink-0 rounded-full ${severityStyles.bg} ${severityStyles.text}`}>
            {severityStyles.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center">
              <span className="font-semibold capitalize text-gray-200">{alert.type}</span>
              <span className="text-xs text-gray-400 shrink-0 ml-2">{formatTimeAgo(alert.timestamp)}</span>
            </div>
            <p className="text-sm text-gray-300 mt-1">{alert.description}</p>
            <div className="text-xs text-gray-400 mt-2 flex items-center">
              <MapPin className="h-3.5 w-3.5 mr-1.5 shrink-0" />
              <span className="truncate">{alert.location}</span>
            </div>
            <div className="font-mono text-xs text-gray-500 mt-2 grid grid-cols-3 gap-x-3 pt-2 border-t border-gray-700/60">
              <span className="truncate">ID: {alert.id.split('-')[1]}</span>
              <span className="truncate">SRC: {alert.source}</span>
              <span className="truncate">@{alert.latitude.toFixed(3)},{alert.longitude.toFixed(3)}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (isPageVersion) {
    return (
      <div className="mt-6">
        <div className="p-2 bg-gray-900/70 border border-gray-700/60 rounded-lg shrink-0 mb-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400 ml-2" />
            <select 
              value={filter}
              onChange={(e) => setFilter(e.target.value as 'all' | TrafficAlert['type'])}
              className="text-sm bg-transparent border-none focus:ring-0 w-full p-1 text-gray-300 font-medium"
            >
              <option value="all">All Types</option>
              <option value="accident">Accident</option>
              <option value="congestion">Congestion</option>
              <option value="roadwork">Roadwork</option>
              <option value="hazard">Hazard</option>
            </select>
          </div>
        </div>
        <div className="border border-gray-700/60 rounded-lg overflow-hidden bg-gray-800/50">
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map(renderAlert)
          ) : (
            <div className="p-12 text-center text-gray-500">
              <p className="font-medium">No alerts match the current filter.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)} className="relative p-2 rounded-full text-gray-400 hover:bg-gray-700/50 hover:text-white transition-colors">
        <Bell className="h-6 w-6" />
        {alerts.length > 0 && (
          <span className="absolute top-0.5 right-0.5 flex h-5 w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500 text-white text-xs items-center justify-center font-bold">{alerts.length}</span>
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-20 right-0 w-[450px] bg-gray-800/80 backdrop-blur-xl rounded-xl shadow-2xl border border-gray-700/60 z-50 flex flex-col"
          >
            <header className="p-4 border-b border-gray-700/60 flex justify-between items-center shrink-0">
              <h3 className="font-semibold text-lg text-gray-200">System Alerts</h3>
              <button onClick={() => setIsOpen(false)} className="p-1 rounded-full text-gray-400 hover:bg-gray-700/50 hover:text-white"><X className="h-5 w-5" /></button>
            </header>

            <div className="p-3 border-b border-gray-700/60 bg-gray-900/50 shrink-0">
                <div className="grid grid-cols-3 gap-3 text-sm">
                    <div className="text-center p-2 rounded-lg bg-red-500/20">
                        <div className="font-bold text-xl text-red-400">{alertCounts.high || 0}</div>
                        <div className="text-xs font-semibold text-red-500">High</div>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-amber-500/20">
                        <div className="font-bold text-xl text-amber-400">{alertCounts.medium || 0}</div>
                        <div className="text-xs font-semibold text-amber-500">Medium</div>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-sky-500/20">
                        <div className="font-bold text-xl text-sky-400">{alertCounts.low || 0}</div>
                        <div className="text-xs font-semibold text-sky-500">Low</div>
                    </div>
                </div>
            </div>

            <div className="p-2 bg-gray-900/50 border-b border-gray-700/60 shrink-0">
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-400 ml-2" />
                <select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as 'all' | TrafficAlert['type'])}
                  className="text-sm bg-transparent border-none focus:ring-0 w-full p-1 text-gray-300 font-medium"
                >
                  <option value="all">All Types</option>
                  <option value="accident">Accident</option>
                  <option value="congestion">Congestion</option>
                  <option value="roadwork">Roadwork</option>
                  <option value="hazard">Hazard</option>
                </select>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto" style={{maxHeight: '60vh'}}>
              {filteredAlerts.length > 0 ? (
                filteredAlerts.map(renderAlert)
              ) : (
                <div className="p-8 text-center text-gray-500">
                  <p>No alerts match the current filter.</p>
                </div>
              )}
            </div>

            <footer className="p-3 bg-gray-900/50 border-t border-gray-700/60 text-center shrink-0">
              <button onClick={() => { setActiveTab('alerts'); setIsOpen(false); }} className="text-sm text-sky-400 hover:text-sky-300 hover:underline font-semibold">View Full Alert Log</button>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
