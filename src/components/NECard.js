import React from 'react';
import { useNavigate } from 'react-router-dom';
import AlarmBadge from './AlarmBadge';
import { useGlobalState } from '../context/GlobalState';

const NECard = ({ id, name, status, alarms, uptime, location, type }) => {
  const navigate = useNavigate();
  const { setSelectedNE } = useGlobalState();   // NEW: use global state

  const getStatusColor = () => {
    if (status === 'Active') return 'green';
    if (status === 'Down') return 'red';
    if (status === 'Maintenance') return 'orange';
    return 'gray';
  };

  const handleClick = () => {
    // Save selected NE globally
    setSelectedNE({ id, name, status, alarms, uptime, location, type });
    // Navigate to detail page
    navigate(`/ne/${id}`);
  };

  return (
    <div
      onClick={handleClick}
      style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '15px',
        margin: '10px',
        width: '250px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
        cursor: 'pointer',
        transition: '0.3s',
      }}
    >
      <h3>{name}</h3>
      <p><strong>Status:</strong> <span style={{ color: getStatusColor() }}>{status}</span></p>
      <p><strong>Alarms:</strong> <AlarmBadge alarms={alarms} /></p>
      <p><strong>Uptime:</strong> {uptime}</p>
      <p><strong>Location:</strong> {location}</p>
      <p><strong>Type:</strong> {type}</p>
    </div>
  );
};

export default NECard;
