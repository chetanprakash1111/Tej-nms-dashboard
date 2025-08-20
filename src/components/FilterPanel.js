import React from 'react';

const FilterPanel = ({ searchTerm, statusFilter, typeFilter, locationFilter, onFilterChange }) => {
  return (
    <div style={{
      display: 'flex',
      gap: '15px',
      marginBottom: '20px'
    }}>
      <input
        type="text"
        placeholder="Search by Name or ID"
        value={searchTerm}
        onChange={e => onFilterChange('search', e.target.value)}
        style={{ padding: '5px', flex: '1' }}
      />

      <select value={statusFilter} onChange={e => onFilterChange('status', e.target.value)}>
        <option value="">All Status</option>
        <option value="Active">Active</option>
        <option value="Down">Down</option>
        <option value="Maintenance">Maintenance</option>
      </select>

      <select value={typeFilter} onChange={e => onFilterChange('type', e.target.value)}>
        <option value="">All Types</option>
        <option value="Router">Router</option>
        <option value="Switch">Switch</option>
        <option value="Aggregator">Aggregator</option>
      </select>

      <select value={locationFilter} onChange={e => onFilterChange('location', e.target.value)}>
        <option value="">All Locations</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Delhi">Delhi</option>
        <option value="Bangalore">Bangalore</option>
      </select>
    </div>
  );
};

export default FilterPanel;
