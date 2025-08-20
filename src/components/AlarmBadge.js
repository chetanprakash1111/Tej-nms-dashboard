import React from 'react';

const AlarmBadge = ({ alarms }) => {
  const getColor = () => {
    if (alarms >= 5) return 'red';      // Critical
    if (alarms >= 3) return 'orange';   // Major
    if (alarms >= 1) return 'goldenrod';// Minor
    return 'green';                     // No alarms
  };

  return (
    <span style={{
      backgroundColor: getColor(),
      color: 'white',
      padding: '5px 10px',
      borderRadius: '12px',
      fontWeight: 'bold'
    }}>
      {alarms}
    </span>
  );
};

export default AlarmBadge;
