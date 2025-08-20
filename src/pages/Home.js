import React, { useState } from 'react';
import nesData from '../data/mockNEs.json';
import NECard from '../components/NECard';
import FilterPanel from '../components/FilterPanel';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');

  const handleFilterChange = (filterType, value) => {
    if (filterType === 'search') setSearchTerm(value);
    if (filterType === 'status') setStatusFilter(value);
    if (filterType === 'type') setTypeFilter(value);
    if (filterType === 'location') setLocationFilter(value);
  };

  const filteredNEs = nesData.filter(ne => {
    return (
      (searchTerm
        ? ne.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ne.id.toLowerCase().includes(searchTerm.toLowerCase())
        : true) &&
      (statusFilter ? ne.status === statusFilter : true) &&
      (typeFilter ? ne.type === typeFilter : true) &&
      (locationFilter ? ne.location === locationFilter : true)
    );
  });

  return (
    <div style={{ padding: '20px' }}>
      <h1>Network Elements Overview</h1>
      <FilterPanel
        searchTerm={searchTerm}
        statusFilter={statusFilter}
        typeFilter={typeFilter}
        locationFilter={locationFilter}
        onFilterChange={handleFilterChange}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {filteredNEs.map(ne => (
          <NECard
            key={ne.id}
            id={ne.id}
            name={ne.name}
            status={ne.status}
            alarms={ne.alarms}
            uptime={ne.uptime}
            location={ne.location}
            type={ne.type}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
