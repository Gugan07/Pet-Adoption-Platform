import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { petService } from '../services/petService';
import { adoptionService } from '../services/adoptionService';
import { useAuth } from '../context/AuthContext';

const PetDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    message: '',
    phone: '',
    address: '',
    experience: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchPet();
  }, [id]);

  const fetchPet = async () => {
    try {
      const data = await petService.getPetById(id);
      setPet(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch pet details');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to apply for adoption');
      navigate('/login');
      return;
    }

    setSubmitting(true);
    setError('');
    
    try {
      await adoptionService.createAdoption({ petId: id, ...formData });
      alert('✅ Application submitted successfully!');
      setShowForm(false);
      setFormData({ message: '', phone: '', address: '', experience: '' });
      navigate('/user/dashboard');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to submit application';
      setError(errorMsg);
      alert('❌ ' + errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!pet) return <div>Pet not found</div>;

  return (
    <div className="pet-details">
      <div className="pet-details-container">
        <img src={pet.image} alt={pet.name} className="pet-details-image" />
        <div className="pet-details-info">
          <h1>{pet.name}</h1>
          <div className="pet-meta">
            <span className={`status ${pet.availability.toLowerCase()}`}>
              {pet.availability}
            </span>
          </div>
          <div className="pet-specs">
            <p><strong>Species:</strong> {pet.species}</p>
            <p><strong>Breed:</strong> {pet.breed}</p>
            <p><strong>Age:</strong> {pet.age} years</p>
            <p><strong>Gender:</strong> {pet.gender}</p>
            <p><strong>Vaccination:</strong> {pet.vaccinationStatus}</p>
            <p><strong>Location:</strong> {pet.location}</p>
            <p><strong>Adoption Fee:</strong> <span className="price-tag">₹{pet.price || 0}</span></p>
          </div>
          <div className="pet-description">
            <h3>About {pet.name}</h3>
            <p>{pet.description}</p>
          </div>
          {pet.availability === 'Available' && user && user.role !== 'shelter' && (
            <button onClick={() => setShowForm(!showForm)} className="btn-primary">
              {showForm ? 'Cancel' : 'Apply for Adoption'}
            </button>
          )}
        </div>
      </div>

      {showForm && (
        <div className="adoption-form">
          <h2>Adoption Application</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Address *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Pet Experience</label>
              <textarea
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="Tell us about your experience with pets..."
              />
            </div>
            <div className="form-group">
              <label>Why do you want to adopt {pet.name}? *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell us why you'd be a great match..."
              />
            </div>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default PetDetails;
