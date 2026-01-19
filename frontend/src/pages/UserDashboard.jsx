import { useState, useEffect } from 'react';
import { adoptionService } from '../services/adoptionService';
import { Link } from 'react-router-dom';

const UserDashboard = () => {
  const [adoptions, setAdoptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAdoptions();
  }, []);

  const fetchAdoptions = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await adoptionService.getUserAdoptions();
      setAdoptions(data || []);
    } catch (err) {
      console.error('Error fetching adoptions:', err);
      setError(err.response?.data?.message || 'Failed to fetch applications');
      setAdoptions([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">🔍 Loading your applications...</div>;

  return (
    <div className="dashboard">
      <h1>📝 My Adoption Applications</h1>
      {error && <div className="error">{error}</div>}
      
      {adoptions.length === 0 ? (
        <div className="empty-state">
          <p>🐾 You haven't applied for any pets yet.</p>
          <Link to="/" className="btn-primary">Browse Pets</Link>
        </div>
      ) : (
        <div className="applications-list">
          {adoptions.map(adoption => (
            <div key={adoption._id} className="application-card">
              {adoption.pet && (
                <>
                  <img src={adoption.pet.image} alt={adoption.pet.name} />
                  <div className="application-info">
                    <h3>{adoption.pet.name}</h3>
                    <p>{adoption.pet.breed} • {adoption.pet.species}</p>
                    <p className="application-message">{adoption.message}</p>
                    <div className="application-footer">
                      <span className={`status ${adoption.status}`}>
                        {adoption.status === 'pending' && '⏳ '}
                        {adoption.status === 'approved' && '✅ '}
                        {adoption.status === 'rejected' && '❌ '}
                        {adoption.status.toUpperCase()}
                      </span>
                      <span className="date">
                        Applied: {new Date(adoption.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
