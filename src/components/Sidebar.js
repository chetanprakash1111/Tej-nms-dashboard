import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside style={{
      width: '220px',
      backgroundColor: '#f4f4f4',
      height: '100vh',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '10px' }}>
            <Link to="/">🏠 Dashboard</Link>
          </li>
          <li>
            <a href="#">⚙ Settings</a>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
