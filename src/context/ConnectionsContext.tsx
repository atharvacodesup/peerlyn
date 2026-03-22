import React, { createContext, useContext, useState, useEffect } from 'react';
import { currentUser } from '../data/mockData';

interface ConnectionsContextType {
  connectedIds: Set<string>;
  toggleConnect: (id: string) => void;
  savedIds: Set<string>;
  toggleSave: (id: string) => void;
}

const ConnectionsContext = createContext<ConnectionsContextType | undefined>(undefined);

export function ConnectionsProvider({ children }: { children: React.ReactNode }) {
  const [connectedIds, setConnectedIds] = useState<Set<string>>(
    new Set(currentUser.connections || [])
  );
  const [savedIds, setSavedIds] = useState<Set<string>>(
    new Set(currentUser.savedProfiles || [])
  );

  const toggleConnect = (id: string) => {
    setConnectedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      
      // Update the mock data to reflect the change
      currentUser.connections = Array.from(newSet) as string[];
      
      return newSet;
    });
  };

  const toggleSave = (id: string) => {
    setSavedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      
      // Update the mock data to reflect the change
      currentUser.savedProfiles = Array.from(newSet) as string[];
      
      return newSet;
    });
  };

  return (
    <ConnectionsContext.Provider value={{ connectedIds, toggleConnect, savedIds, toggleSave }}>
      {children}
    </ConnectionsContext.Provider>
  );
}

export function useConnections() {
  const context = useContext(ConnectionsContext);
  if (context === undefined) {
    throw new Error('useConnections must be used within a ConnectionsProvider');
  }
  return context;
}
