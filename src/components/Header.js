import React from 'react';
import { useGlobalState } from '../context/GlobalState';

const Header = () => {
  const { globalAlarmCount, theme, setTheme } = useGlobalState();

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header style={{
      backgroundColor: theme === 'light' ? '#282c34' : '#111',
      color: 'white',
      padding: '15px 20px',
      fontSize: '20px',
      fontWeight: 'bold',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <span>TejNMS Insight – Network Monitoring Dashboard</span>
      <div>
        <span style={{ marginRight: '20px' }}>Total Alarms: {globalAlarmCount}</span>
        <button onClick={toggleTheme} style={{
          backgroundColor: 'white',
          border: '1px solid #ccc',
          borderRadius: '5px',
          padding: '5px 10px',
          cursor: 'pointer'
        }}>
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </div>
    </header>
  );
};

export default Header;
