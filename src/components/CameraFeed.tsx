import { Card } from "@/components/ui/card";
import { DetectionBox } from "./DetectionBox";

interface Vehicle {
  id: string;
  type: string;
  confidence: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface CameraFeedProps {
  title?: string;
  imageUrl: string;
  vehicles: Vehicle[];
  className?: string;
}

export const CameraFeed = ({ title, imageUrl, vehicles, className }: CameraFeedProps) => {
  return (
    <Card className={`relative overflow-hidden glass-effect border-0 animate-fade-in ${className}`}>
      <div className="relative group">
        <img 
          src={imageUrl} 
          alt="Traffic camera feed" 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Detection overlays */}
        {vehicles.map((vehicle) => (
          <DetectionBox
            key={vehicle.id}
            vehicle={vehicle}
          />
        ))}
        
        {/* Camera title overlay */}
        {title && (
          <div className="absolute top-3 left-3 glass-effect text-white px-3 py-2 text-sm font-medium rounded-lg">
            {title}
          </div>
        )}
        
        {/* Status indicator */}
        <div className="absolute top-3 right-3 w-3 h-3 bg-detection-green rounded-full animate-pulse-glow"></div>
      </div>
    </Card>
  );
};