import { useState } from 'react';

const SearchFilter = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    search: '',
    species: '',
    location: '',
    availability: ''
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    onFilter(filters);
  };

  const handleReset = (e) => {
    e.preventDefault();
    const resetFilters = { search: '', species: '', location: '', availability: '' };
    setFilters(resetFilters);
    onFilter(resetFilters);
  };

  return (
    <form className="search-filter" onSubmit={handleSearch}>
      <input
        type="text"
        name="search"
        placeholder="Search by name or breed..."
        value={filters.search}
        onChange={handleChange}
        className="search-input"
      />
      <select name="species" value={filters.species} onChange={handleChange}>
        <option value="">All Species</option>
        <option value="Dog">🐕 Dog</option>
        <option value="Cat">🐈 Cat</option>
        <option value="Bird">🐦 Bird</option>
        <option value="Rabbit">🐰 Rabbit</option>
        <option value="Other">🐾 Other</option>
      </select>
      <input
        type="text"
        name="location"
        placeholder="Location"
        value={filters.location}
        onChange={handleChange}
      />
      <select name="availability" value={filters.availability} onChange={handleChange}>
        <option value="">All Status</option>
        <option value="Available">✅ Available</option>
        <option value="Pending">⏳ Pending</option>
        <option value="Adopted">❤️ Adopted</option>
      </select>
      <button type="submit" className="btn-search">🔍 Search</button>
      <button type="button" onClick={handleReset} className="btn-reset">Reset</button>
    </form>
  );
};

export default SearchFilter;
