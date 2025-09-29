import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type SignalState = 'red' | 'yellow' | 'green';

interface TrafficSignalContextType {
  signals: SignalState[];
  activeSignal: number;
  isAuto: boolean;
  setSignals: (signals: SignalState[]) => void;
  setActiveSignal: (signal: number) => void;
  setIsAuto: (isAuto: boolean) => void;
  updateSignal: (id: number, state: SignalState) => void;
}

const TrafficSignalContext = createContext<TrafficSignalContextType | undefined>(undefined);

export const TrafficSignalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [signals, setSignalsState] = useState<SignalState[]>(['red', 'red', 'red', 'red']);
  const [activeSignal, setActiveSignalState] = useState<number>(0);
  const [isAuto, setIsAutoState] = useState<boolean>(true);

  // Load state from localStorage on initial render
  useEffect(() => {
    const savedState = localStorage.getItem('trafficSignals');
    if (savedState) {
      try {
        const { signals, activeSignal, isAuto } = JSON.parse(savedState);
        setSignalsState(signals);
        setActiveSignalState(activeSignal);
        setIsAutoState(isAuto);
      } catch (e) {
        console.error('Failed to load traffic signal state', e);
      }
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    const state = { signals, activeSignal, isAuto };
    localStorage.setItem('trafficSignals', JSON.stringify(state));
  }, [signals, activeSignal, isAuto]);

  const updateSignal = (id: number, newState: SignalState) => {
    setSignalsState(prev => {
      const newSignals = [...prev];
      
      // If changing to green, set all other signals to red
      if (newState === 'green') {
        newSignals.fill('red');
      }
      
      newSignals[id] = newState;
      return newSignals;
    });
    
    if (newState === 'green') {
      setActiveSignalState(id);
    }
  };

  const setSignals = (newSignals: SignalState[]) => {
    setSignalsState(newSignals);
  };

  const setActiveSignal = (signal: number) => {
    setActiveSignalState(signal);
  };

  const setIsAuto = (auto: boolean) => {
    setIsAutoState(auto);
  };

  return (
    <TrafficSignalContext.Provider 
      value={{
        signals,
        activeSignal,
        isAuto,
        setSignals,
        setActiveSignal,
        setIsAuto,
        updateSignal
      }}
    >
      {children}
    </TrafficSignalContext.Provider>
  );
};

export const useTrafficSignals = () => {
  const context = useContext(TrafficSignalContext);
  if (context === undefined) {
    throw new Error('useTrafficSignals must be used within a TrafficSignalProvider');
  }
  return context;
};

export const useSignalState = (signalId: number) => {
  const { signals } = useTrafficSignals();
  return signals[signalId] || 'red';
};
