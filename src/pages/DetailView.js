import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import nesData from '../data/mockNEs.json';
import { useGlobalState } from '../context/GlobalState';

const DetailView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedNE } = useGlobalState();   // NEW: read from global state

  // If no NE in context (e.g., page refreshed), fallback to JSON lookup
  const ne = selectedNE || nesData.find(item => item.id === id);

  const [alarmHistory, setAlarmHistory] = useState([]);
  const [interfaces, setInterfaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const severities = ['Critical', 'Major', 'Minor'];
      const randomAlarms = Array.from({ length: 3 }, (_, i) => ({
        time: new Date(Date.now() - i * 86400000).toLocaleString(),
        severity: severities[Math.floor(Math.random() * severities.length)],
        message: ['Link Down', 'High CPU Usage', 'Packet Loss Detected'][Math.floor(Math.random() * 3)]
      }));

      const randomInterfaces = [
        { name: 'GigabitEthernet0/1', status: Math.random() > 0.5 ? 'Up' : 'Down' },
        { name: 'GigabitEthernet0/2', status: Math.random() > 0.5 ? 'Up' : 'Down' },
        { name: 'GigabitEthernet0/3', status: Math.random() > 0.5 ? 'Up' : 'Down' }
      ];

      setAlarmHistory(randomAlarms);
      setInterfaces(randomInterfaces);
      setLoading(false);
    }, 1000);
  }, []);

  const getSeverityColor = (severity) => {
    if (severity === 'Critical') return 'red';
    if (severity === 'Major') return 'orange';
    if (severity === 'Minor') return 'goldenrod';
    return 'gray';
  };

  if (!ne) {
    return <h2 style={{ padding: '20px' }}>Network Element not found</h2>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={() => navigate(-1)}>⬅ Back</button>
      <h1>{ne.name}</h1>
      <p><strong>Status:</strong> {ne.status}</p>
      <p><strong>Alarms:</strong> {ne.alarms}</p>
      <p><strong>Uptime:</strong> {ne.uptime}</p>
      <p><strong>Location:</strong> {ne.location}</p>
      <p><strong>Type:</strong> {ne.type}</p>

      <h3>Performance Metrics (Simulated)</h3>
      <p>CPU Usage: {Math.floor(Math.random() * 100)}%</p>
      <p>Memory Usage: {Math.floor(Math.random() * 100)}%</p>

      {loading ? (
        <p>Loading alarm history and interfaces...</p>
      ) : (
        <>
          <h3>Alarm History</h3>
          <ul>
            {alarmHistory.map((alarm, index) => (
              <li key={index} style={{ color: getSeverityColor(alarm.severity) }}>
                [{alarm.time}] {alarm.severity}: {alarm.message}
              </li>
            ))}
          </ul>

          <h3>Interface Status</h3>
          <table border="1" cellPadding="5" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>Interface</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {interfaces.map((iface, index) => (
                <tr key={index}>
                  <td>{iface.name}</td>
                  <td style={{ color: iface.status === 'Up' ? 'green' : 'red' }}>
                    {iface.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default DetailView;
