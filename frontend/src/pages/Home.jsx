import { useState, useEffect } from 'react';
import { petService } from '../services/petService';
import PetCard from '../components/PetCard';
import SearchFilter from '../components/SearchFilter';

const Home = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({});

  useEffect(() => {
    fetchPets();
  }, [filters]);

  const fetchPets = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await petService.getPets(filters);
      setPets(data.pets || []);
    } catch (err) {
      console.error('Error fetching pets:', err);
      setError(err.response?.data?.message || 'Failed to fetch pets');
      setPets([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="home">
      <div className="hero">
        <h1>🐾 Find Your Perfect Companion</h1>
        <p>Give a loving home to pets in need</p>
      </div>

      <SearchFilter onFilter={handleFilter} />

      {error && <div className="error">{error}</div>}

      {!loading && !error && (
        <div style={{ marginBottom: '1rem', color: '#7f8c8d', fontSize: '0.95rem' }}>
          {pets.length > 0 ? (
            <p>✨ Found {pets.length} {pets.length === 1 ? 'pet' : 'pets'} matching your search</p>
          ) : (
            <p>No pets found. Try different filters.</p>
          )}
        </div>
      )}

      {loading ? (
        <div className="loading">🔍 Searching for pets...</div>
      ) : (
        <div className="pets-grid">
          {pets.length > 0 ? (
            pets.map(pet => <PetCard key={pet._id} pet={pet} />)
          ) : (
            <p className="no-pets">😔 No pets found. Try adjusting your filters or search terms.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
