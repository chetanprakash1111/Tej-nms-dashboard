import React, { createContext, useState, useContext } from 'react';
import nesData from '../data/mockNEs.json';

// Create Context
const GlobalContext = createContext();

// Provider component
export const GlobalProvider = ({ children }) => {
  const [selectedNE, setSelectedNE] = useState(null);

  // Global alarm count = sum of all alarms in mock data
  const globalAlarmCount = nesData.reduce((total, ne) => total + ne.alarms, 0);

  // NEW: User preference - Theme
  const [theme, setTheme] = useState('light'); // default is light mode

  return (
    <GlobalContext.Provider value={{ selectedNE, setSelectedNE, globalAlarmCount, theme, setTheme }}>
      {children}
    </GlobalContext.Provider>
  );
};

// Custom hook to use global state
export const useGlobalState = () => useContext(GlobalContext);
