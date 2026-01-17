import { Link } from 'react-router-dom';

const PetCard = ({ pet }) => {
  const getDefaultImage = (species) => {
    const images = {
      'Dog': 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      'Cat': 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop',
      'Bird': 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&h=300&fit=crop',
      'Rabbit': 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&h=300&fit=crop',
      'Other': 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400&h=300&fit=crop'
    };
    return images[species] || images['Other'];
  };

  return (
    <div className="pet-card">
      <img 
        src={pet.image || getDefaultImage(pet.species)} 
        alt={pet.name} 
        className="pet-image"
        onError={(e) => { e.target.src = getDefaultImage(pet.species); }}
      />
      <div className="pet-info">
        <div className="pet-header">
          <h3>{pet.name}</h3>
          <span className="pet-price">₹{pet.price || 0}</span>
        </div>
        <p className="pet-breed">{pet.breed} • {pet.species}</p>
        <p className="pet-details">
          🎂 {pet.age} {pet.age === 1 ? 'year' : 'years'} old • {pet.gender === 'Male' ? '♂️' : '♀️'} {pet.gender}
        </p>
        <p className="pet-location">📍 {pet.location}</p>
        <p className="pet-vaccination">💉 {pet.vaccinationStatus}</p>
        <div className="pet-footer">
          <span className={`status ${pet.availability.toLowerCase()}`}>
            {pet.availability === 'Available' && '✅ '}
            {pet.availability === 'Pending' && '⏳ '}
            {pet.availability === 'Adopted' && '❤️ '}
            {pet.availability}
          </span>
          <Link to={`/pets/${pet._id}`} className="btn-view">
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PetCard;
