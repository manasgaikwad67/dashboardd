interface Vehicle {
  id: string;
  type: string;
  confidence: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface DetectionBoxProps {
  vehicle: Vehicle;
}

export const DetectionBox = ({ vehicle }: DetectionBoxProps) => {
  const getColorClass = () => {
    switch (vehicle.type.toLowerCase()) {
      case "truck":
        return "border-detection-blue";
      case "bus":
        return "border-detection-cyan";
      default:
        return "border-detection-green";
    }
  };

  const getBgColorClass = () => {
    switch (vehicle.type.toLowerCase()) {
      case "truck":
        return "bg-detection-blue";
      case "bus":
        return "bg-detection-cyan";
      default:
        return "bg-detection-green";
    }
  };

  return (
    <div
      className={`absolute border-2 animate-pulse-slow ${getColorClass()}`}
      style={{
        left: `${vehicle.x}%`,
        top: `${vehicle.y}%`,
        width: `${vehicle.width}%`,
        height: `${vehicle.height}%`,
      }}
    >
      {/* Vehicle type and confidence label */}
      <div className={`absolute -top-7 left-0 ${getBgColorClass()} text-black px-2 py-1 text-xs font-bold font-mono rounded-sm`}>
        {vehicle.type} {(vehicle.confidence * 100).toFixed(0)}%
      </div>
      
      {/* Corner indicators with glow effect */}
      <div className={`absolute top-0 left-0 w-2 h-2 ${getBgColorClass()} glow-green`}></div>
      <div className={`absolute top-0 right-0 w-2 h-2 ${getBgColorClass()} glow-green`}></div>
      <div className={`absolute bottom-0 left-0 w-2 h-2 ${getBgColorClass()} glow-green`}></div>
      <div className={`absolute bottom-0 right-0 w-2 h-2 ${getBgColorClass()} glow-green`}></div>
    </div>
  );
};