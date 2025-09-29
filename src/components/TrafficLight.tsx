import { cn } from "@/lib/utils";

interface TrafficLightProps {
  status: "green" | "amber" | "red" | "gray";
  className?: string;
}

export const TrafficLight = ({ status, className }: TrafficLightProps) => {
  const getColorClass = () => {
    switch (status) {
      case "green":
        return "bg-detection-green glow-green";
      case "amber":
        return "bg-traffic-amber";
      case "red":
        return "bg-traffic-red animate-pulse-slow";
      default:
        return "bg-traffic-gray";
    }
  };

  return (
    <div className={cn(
      "w-10 h-10 rounded-full border-2 border-white/20 transition-all duration-300",
      getColorClass(),
      className
    )} />
  );
};