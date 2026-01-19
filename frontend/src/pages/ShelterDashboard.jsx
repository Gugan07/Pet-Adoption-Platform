import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { petService } from '../services/petService';
import { adoptionService } from '../services/adoptionService';

const ShelterDashboard = () => {
  const [pets, setPets] = useState([]);
  const [adoptions, setAdoptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pets');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [petsData, adoptionsData] = await Promise.all([
        petService.getShelterPets(),
        adoptionService.getShelterAdoptions()
      ]);
      setPets(petsData);
      setAdoptions(adoptionsData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this pet?')) {
      try {
        await petService.deletePet(id);
        setPets(pets.filter(pet => pet._id !== id));
        alert('Pet deleted successfully');
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete pet');
      }
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await adoptionService.updateAdoptionStatus(id, status);
      alert(`Application ${status} successfully`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard">
      <h1>Shelter Dashboard</h1>
      
      <div className="stats">
        <div className="stat-card">
          <h3>{pets.length}</h3>
          <p>Total Pets</p>
        </div>
        <div className="stat-card">
          <h3>{adoptions.filter(a => a.status === 'pending').length}</h3>
          <p>Pending Applications</p>
        </div>
        <div className="stat-card">
          <h3>{pets.filter(p => p.availability === 'Adopted').length}</h3>
          <p>Adopted Pets</p>
        </div>
      </div>

      <div className="tabs">
        <button 
          className={activeTab === 'pets' ? 'active' : ''} 
          onClick={() => setActiveTab('pets')}
        >
          My Pets
        </button>
        <button 
          className={activeTab === 'applications' ? 'active' : ''} 
          onClick={() => setActiveTab('applications')}
        >
          Applications
        </button>
      </div>

      {activeTab === 'pets' && (
        <div className="pets-management">
          <Link to="/shelter/add-pet" className="btn-primary">Add New Pet</Link>
          <div className="pets-table">
            {pets.map(pet => (
              <div key={pet._id} className="pet-row">
                <img src={pet.image} alt={pet.name} />
                <div className="pet-row-info">
                  <h3>{pet.name}</h3>
                  <p>{pet.breed} • {pet.species}</p>
                  <span className={`status ${pet.availability.toLowerCase()}`}>
                    {pet.availability}
                  </span>
                </div>
                <div className="pet-row-actions">
                  <Link to={`/shelter/edit-pet/${pet._id}`} className="btn-edit">
                    Edit
                  </Link>
                  <button onClick={() => handleDelete(pet._id)} className="btn-delete">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'applications' && (
        <div className="applications-management">
          {adoptions.length === 0 ? (
            <p>No applications yet.</p>
          ) : (
            adoptions.map(adoption => (
              <div key={adoption._id} className="application-card">
                <div className="application-header">
                  <h3>{adoption.pet.name}</h3>
                  <span className={`status ${adoption.status}`}>
                    {adoption.status.toUpperCase()}
                  </span>
                </div>
                <div className="applicant-info">
                  <p><strong>Applicant:</strong> {adoption.user.name}</p>
                  <p><strong>Email:</strong> {adoption.user.email}</p>
                  <p><strong>Phone:</strong> {adoption.userDetails.phone}</p>
                  <p><strong>Address:</strong> {adoption.userDetails.address}</p>
                  <p><strong>Message:</strong> {adoption.message}</p>
                  {adoption.userDetails.experience && (
                    <p><strong>Experience:</strong> {adoption.userDetails.experience}</p>
                  )}
                </div>
                {adoption.status === 'pending' && (
                  <div className="application-actions">
                    <button 
                      onClick={() => handleStatusUpdate(adoption._id, 'approved')}
                      className="btn-approve"
                    >
                      Approve
                    </button>
                    <button 
                      onClick={() => handleStatusUpdate(adoption._id, 'rejected')}
                      className="btn-reject"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default ShelterDashboard;
