import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { petService } from '../services/petService';

const AddEditPet = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    name: '',
    species: 'Dog',
    breed: '',
    age: '',
    gender: 'Male',
    description: '',
    vaccinationStatus: 'Fully Vaccinated',
    location: '',
    price: '',
    image: '',
    availability: 'Available'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      fetchPet();
    }
  }, [id]);

  const fetchPet = async () => {
    try {
      const data = await petService.getPetById(id);
      setFormData(data);
    } catch (err) {
      setError('Failed to fetch pet details');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isEdit) {
        await petService.updatePet(id, formData);
        alert('Pet updated successfully!');
      } else {
        await petService.createPet(formData);
        alert('Pet added successfully!');
      }
      navigate('/shelter/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-edit-pet">
      <h1>{isEdit ? 'Edit Pet' : 'Add New Pet'}</h1>
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="pet-form">
        <div className="form-row">
          <div className="form-group">
            <label>Pet Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Species *</label>
            <select name="species" value={formData.species} onChange={handleChange} required>
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Bird">Bird</option>
              <option value="Rabbit">Rabbit</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Breed *</label>
            <input
              type="text"
              name="breed"
              value={formData.breed}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Age (years) *</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              min="0"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Gender *</label>
            <select name="gender" value={formData.gender} onChange={handleChange} required>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div className="form-group">
            <label>Vaccination Status *</label>
            <select name="vaccinationStatus" value={formData.vaccinationStatus} onChange={handleChange} required>
              <option value="Fully Vaccinated">Fully Vaccinated</option>
              <option value="Partially Vaccinated">Partially Vaccinated</option>
              <option value="Not Vaccinated">Not Vaccinated</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Location *</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Adoption Fee (₹) *</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="0"
              required
              placeholder="0"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Image URL</label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://example.com/pet-image.jpg"
          />
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            required
            placeholder="Tell us about this pet's personality, habits, and special needs..."
          />
        </div>

        {isEdit && (
          <div className="form-group">
            <label>Availability</label>
            <select name="availability" value={formData.availability} onChange={handleChange}>
              <option value="Available">Available</option>
              <option value="Pending">Pending</option>
              <option value="Adopted">Adopted</option>
            </select>
          </div>
        )}

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Saving...' : (isEdit ? 'Update Pet' : 'Add Pet')}
          </button>
          <button type="button" onClick={() => navigate('/shelter/dashboard')} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEditPet;
