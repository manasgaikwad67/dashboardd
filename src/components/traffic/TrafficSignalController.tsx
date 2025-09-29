import React, { useEffect } from 'react';
import { TrafficLight } from '../TrafficLight';
import { Button } from '../ui/button';
import { useTrafficSignals } from '@/contexts/TrafficSignalContext';

type SignalState = 'red' | 'yellow' | 'green';

interface TrafficSignalProps {
  id: number;
  state: SignalState;
  onStateChange: (id: number, newState: SignalState) => void;
  isActive: boolean;
}

const TrafficSignal: React.FC<TrafficSignalProps> = ({ id, state, onStateChange, isActive }) => {
  const handleManualChange = () => {
    // Cycle through states: red -> green -> yellow -> red
    const nextState = state === 'red' ? 'green' : state === 'green' ? 'yellow' : 'red';
    onStateChange(id, nextState);
  };

  return (
    <div className={`flex flex-col items-center p-4 rounded-lg ${isActive ? 'bg-gray-800' : 'bg-gray-900'}`}>
      <div className="flex flex-col items-center space-y-2 p-4 bg-gray-800 rounded-lg">
        <div className="w-20 h-20 rounded-full mb-2 flex items-center justify-center">
          <TrafficLight status={state === 'red' ? 'red' : 'gray'} className="w-6 h-6" />
        </div>
        <div className="w-20 h-20 rounded-full mb-2 flex items-center justify-center">
          <TrafficLight status={state === 'yellow' ? 'amber' : 'gray'} className="w-6 h-6" />
        </div>
        <div className="w-20 h-20 rounded-full mb-4 flex items-center justify-center">
          <TrafficLight status={state === 'green' ? 'green' : 'gray'} className="w-6 h-6" />
        </div>
        <Button 
          onClick={handleManualChange}
          variant="outline"
          className="w-full"
        >
          Signal {id + 1}
        </Button>
      </div>
    </div>
  );
};

const TrafficSignalController: React.FC = () => {
  const {
    signals,
    activeSignal,
    isAuto,
    setSignals,
    setActiveSignal,
    setIsAuto,
    updateSignal
  } = useTrafficSignals();

  // Handle automatic signal switching
  useEffect(() => {
    if (!isAuto) return;

    const greenTime = 10000; // 10 seconds green
    const yellowTime = 10000; // 10 seconds yellow
    const redTime = 5000;     // 5 seconds all red (transition time)
    let lastUpdateTime = Date.now();
    let currentState: 'green' | 'yellow' | 'red' = signals[activeSignal] as 'green' | 'yellow' | 'red' || 'red';
    let nextSignal = (activeSignal + 1) % 4;

    const timer = setInterval(() => {
      const now = Date.now();
      const elapsed = now - lastUpdateTime;
      
      // Handle state transitions based on elapsed time
      if (currentState === 'green' && elapsed >= greenTime) {
        // Transition to yellow
        currentState = 'yellow';
        lastUpdateTime = now;
        updateSignal(activeSignal, 'yellow');
      } else if (currentState === 'yellow' && elapsed >= yellowTime) {
        // Transition to red and prepare next signal
        currentState = 'red';
        lastUpdateTime = now;
        updateSignal(activeSignal, 'red');
        nextSignal = (activeSignal + 1) % 4;
      } else if (currentState === 'red' && elapsed >= redTime) {
        // Transition to green for next signal
        currentState = 'green';
        lastUpdateTime = now;
        setActiveSignal(nextSignal);
        updateSignal(nextSignal, 'green');
      }
    }, 1000); // Check every second

    return () => clearInterval(timer);
  }, [activeSignal, isAuto]);

  const handleManualStateChange = (id: number, newState: SignalState) => {
    if (isAuto) return; // Prevent manual changes in auto mode
    updateSignal(id, newState);
  };

  const toggleAutoMode = () => {
    setIsAuto(!isAuto);
    // Reset all signals to red when switching modes
    if (!isAuto) {
      setSignals(['red', 'red', 'red', 'red']);
      setActiveSignal(0);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Traffic Signal Controller</h2>
        <Button 
          onClick={toggleAutoMode}
          variant={isAuto ? "default" : "outline"}
          className="w-32"
        >
          {isAuto ? 'Auto Mode' : 'Manual Mode'}
        </Button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {signals.map((state, index) => (
          <TrafficSignal
            key={index}
            id={index}
            state={state}
            onStateChange={handleManualStateChange}
            isActive={index === activeSignal}
          />
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-gray-800 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Instructions</h3>
        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-300">
          <li>Auto Mode: Signals cycle automatically (30s cycle)</li>
          <li>Manual Mode: Click on signal buttons to change their state</li>
          <li>Current Mode: <span className="font-bold">{isAuto ? 'Automatic' : 'Manual'}</span></li>
        </ul>
      </div>
    </div>
  );
};

export default TrafficSignalController;
