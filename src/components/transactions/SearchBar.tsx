import React from 'react';
import Input from '../ui/Input';
import { useApp } from '../../context/AppContext';

const SearchBar: React.FC = () => {
  const { filters, setFilters } = useApp();
  return (
    <div className="w-full">
      <Input placeholder="Search by name or category..." value={filters.q || ''} onChange={e=>setFilters({...filters, q: e.target.value})} />
    </div>
  );
};

export default SearchBar;
