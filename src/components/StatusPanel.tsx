import { Card } from "@/components/ui/card";
import { TrafficLight } from "./TrafficLight";

type SignalState = 'red' | 'yellow' | 'green';

interface StatusPanelProps {
  status: SignalState;
  vehicleCount: number;
  className?: string;
}

export const StatusPanel = ({ status, vehicleCount, className }: StatusPanelProps) => {
  return (
    <Card className={`glass-effect border-0 animate-fade-in ${className}`}>
      <div className="p-6">
        <div className="flex flex-col items-center space-y-6">
          {/* Traffic light indicators */}
          <div className="flex flex-col space-y-3">
            <TrafficLight status={status === "red" ? "red" : "gray"} />
            <TrafficLight status={status === "yellow" ? "amber" : "gray"} />
            <TrafficLight status={status === "green" ? "green" : "gray"} />
          </div>
          
          {/* Status text */}
          <div className="text-center">
            <div className="text-lg font-semibold uppercase text-primary mb-1 font-mono">
              {status === 'yellow' ? 'amber' : status}
            </div>
            <div className="text-sm text-muted-foreground font-mono">
              {status === "green" ? "1m 24s" : "30s"}
            </div>
          </div>
          
          {/* Vehicle count */}
          <div className="w-full">
            <div className="text-center border-t border-border/50 pt-4">
              <div className="text-sm font-medium text-muted-foreground mb-3">Vehicle Counts</div>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Cars</span>
                  <span className="font-mono font-semibold text-detection-green">{vehicleCount}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Trucks</span>
                  <span className="font-mono font-semibold text-detection-blue">2</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Buses</span>
                  <span className="font-mono font-semibold text-detection-cyan">0</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Bikes</span>
                  <span className="font-mono font-semibold text-traffic-amber">1</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};