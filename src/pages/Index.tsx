import { CameraFeed } from "@/components/CameraFeed";
import { StatusPanel } from "@/components/StatusPanel";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { useSignalState } from "@/contexts/TrafficSignalContext";
import cameraFeed1 from "@/assets/camera-feed-1.jpg";
import cameraFeed2 from "@/assets/camera-feed-2.jpg";
import cameraFeed3 from "@/assets/camera-feed-3.jpg";
import cameraFeed4 from "@/assets/camera-feed-4.jpg";

const Index = () => {
  // Mock vehicle detection data
  const mockVehicles1 = [
    { id: "1", type: "Car", confidence: 0.94, x: 15, y: 45, width: 12, height: 18 },
    { id: "2", type: "Car", confidence: 0.87, x: 35, y: 38, width: 14, height: 20 },
    { id: "3", type: "Truck", confidence: 0.91, x: 55, y: 42, width: 18, height: 25 },
  ];

  const mockVehicles2 = [
    { id: "4", type: "Car", confidence: 0.89, x: 20, y: 50, width: 15, height: 22 },
    { id: "5", type: "Bus", confidence: 0.95, x: 45, y: 35, width: 20, height: 30 },
    { id: "6", type: "Car", confidence: 0.82, x: 70, y: 55, width: 12, height: 18 },
  ];

  const mockVehicles3 = [
    { id: "7", type: "Truck", confidence: 0.93, x: 25, y: 40, width: 22, height: 28 },
    { id: "8", type: "Car", confidence: 0.88, x: 60, y: 48, width: 14, height: 20 },
  ];

  const mockVehicles4 = [
    { id: "9", type: "Car", confidence: 0.96, x: 30, y: 45, width: 16, height: 22 },
    { id: "10", type: "Van", confidence: 0.85, x: 55, y: 38, width: 18, height: 24 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-12">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Traffic Monitoring System</h1>
              <p className="text-lg text-gray-600">
                Real-time AI-powered vehicle detection and traffic management
              </p>
            </div>
            <Link to="/dashboard">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Go to Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          {/* Status Bar */}
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-700">System Online</span>
              </div>
              <div className="text-sm text-gray-600">
                Last Update: {new Date().toLocaleTimeString()}
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Monitoring 4 active camera feeds
            </div>
          </div>
          
          {/* Feature Highlights */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Real-time Analytics</h3>
              <p className="text-gray-600 text-sm">Monitor traffic patterns and vehicle density with our advanced analytics dashboard.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="bg-amber-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <AlertTriangle className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Instant Alerts</h3>
              <p className="text-gray-600 text-sm">Get notified immediately about accidents, congestion, and road hazards.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Smart Monitoring</h3>
              <p className="text-gray-600 text-sm">AI-powered traffic monitoring for accurate and reliable data analysis.</p>
            </div>
          </div>
        </header>

        {/* Camera Feeds Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <CameraFeed
            title="Camera 1 - Highway A1"
            imageUrl={cameraFeed1}
            vehicles={mockVehicles1}
            className="aspect-[4/3]"
          />
          
          <CameraFeed
            title="Camera 2 - Intersection B2"
            imageUrl={cameraFeed2}
            vehicles={mockVehicles2}
            className="aspect-[4/3]"
          />
          
          <CameraFeed
            title="Camera 3 - Commercial District C3"
            imageUrl={cameraFeed3}
            vehicles={mockVehicles3}
            className="aspect-[4/3]"
          />
          
          <CameraFeed
            title="Camera 4 - Rural Route D4"
            imageUrl={cameraFeed4}
            vehicles={mockVehicles4}
            className="aspect-[4/3]"
          />
        </div>

        {/* Traffic Control Panel */}
        <div className="glass-effect rounded-xl p-8 border-0 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-foreground font-inter">Traffic Control Center</h2>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-detection-green rounded-full animate-pulse"></div>
                <span className="text-sm text-muted-foreground font-mono">All Systems Active</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <h3 className="text-sm font-medium text-muted-foreground mb-3 font-inter">Intersection 1</h3>
              <StatusPanel status={useSignalState(0)} vehicleCount={3} />
            </div>
            
            <div className="text-center">
              <h3 className="text-sm font-medium text-muted-foreground mb-3 font-inter">Intersection 2</h3>
              <StatusPanel status={useSignalState(1)} vehicleCount={6} />
            </div>
            
            <div className="text-center">
              <h3 className="text-sm font-medium text-muted-foreground mb-3 font-inter">Intersection 3</h3>
              <StatusPanel status={useSignalState(2)} vehicleCount={2} />
            </div>
            
            <div className="text-center">
              <h3 className="text-sm font-medium text-muted-foreground mb-3 font-inter">Intersection 4</h3>
              <StatusPanel status={useSignalState(3)} vehicleCount={4} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
