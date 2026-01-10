require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Pet = require('./models/Pet');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

const demoPets = [
  {
    name: 'Max',
    species: 'Dog',
    breed: 'Golden Retriever',
    age: 3,
    gender: 'Male',
    description: 'Max is a friendly and energetic Golden Retriever who loves to play fetch and go for long walks. He is great with kids and other pets. Max is house-trained and knows basic commands. He would be perfect for an active family!',
    vaccinationStatus: 'Fully Vaccinated',
    location: 'Chennai, Tamil Nadu',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=800&h=600&fit=crop'
  },
  {
    name: 'Bella',
    species: 'Cat',
    breed: 'Persian',
    age: 2,
    gender: 'Female',
    description: 'Bella is a beautiful Persian cat with a calm and gentle personality. She loves to cuddle and enjoys quiet environments. Bella is litter-trained and gets along well with other cats. Perfect for someone looking for a loving companion!',
    vaccinationStatus: 'Fully Vaccinated',
    location: 'Coimbatore, Tamil Nadu',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&h=600&fit=crop'
  },
  {
    name: 'Charlie',
    species: 'Dog',
    breed: 'Labrador Retriever',
    age: 4,
    gender: 'Male',
    description: 'Charlie is an intelligent and loyal Labrador who loves water and outdoor activities. He is well-trained, obedient, and excellent with children. Charlie would thrive in a home with a backyard where he can run and play!',
    vaccinationStatus: 'Fully Vaccinated',
    location: 'Madurai, Tamil Nadu',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=600&fit=crop'
  },
  {
    name: 'Luna',
    species: 'Cat',
    breed: 'Siamese',
    age: 1,
    gender: 'Female',
    description: 'Luna is a playful and curious Siamese kitten with striking blue eyes. She is very social and loves attention. Luna is perfect for families or individuals who can give her lots of love and playtime. She is litter-trained and very affectionate!',
    vaccinationStatus: 'Fully Vaccinated',
    location: 'Trichy, Tamil Nadu',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=800&h=600&fit=crop'
  },
  {
    name: 'Rocky',
    species: 'Dog',
    breed: 'Bulldog',
    age: 5,
    gender: 'Male',
    description: 'Rocky is a calm and gentle Bulldog who loves to relax and enjoy the company of his humans. Despite his tough appearance, he is very sweet and loves belly rubs. Rocky is great with kids and makes an excellent family pet!',
    vaccinationStatus: 'Fully Vaccinated',
    location: 'Salem, Tamil Nadu',
    price: 32000,
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&h=600&fit=crop'
  },
  {
    name: 'Daisy',
    species: 'Dog',
    breed: 'Beagle',
    age: 2,
    gender: 'Female',
    description: 'Daisy is an adorable Beagle with a friendly and curious nature. She loves to explore and has a great sense of smell. Daisy is energetic and would be perfect for an active family who enjoys outdoor adventures!',
    vaccinationStatus: 'Fully Vaccinated',
    location: 'Tirunelveli, Tamil Nadu',
    price: 22000,
    image: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=800&h=600&fit=crop'
  },
  {
    name: 'Milo',
    species: 'Cat',
    breed: 'Maine Coon',
    age: 3,
    gender: 'Male',
    description: 'Milo is a majestic Maine Coon with a friendly and sociable personality. He is very intelligent and loves to play interactive games. Milo gets along well with other pets and would make a wonderful addition to any home!',
    vaccinationStatus: 'Fully Vaccinated',
    location: 'Vellore, Tamil Nadu',
    price: 20000,
    image: 'https://images.unsplash.com/photo-1615789591457-74a63395c990?w=800&h=600&fit=crop'
  },
  {
    name: 'Buddy',
    species: 'Dog',
    breed: 'German Shepherd',
    age: 4,
    gender: 'Male',
    description: 'Buddy is a loyal and protective German Shepherd who is great for families. He is well-trained, obedient, and loves to learn new tricks. Buddy needs an active home where he can get plenty of exercise and mental stimulation!',
    vaccinationStatus: 'Fully Vaccinated',
    location: 'Erode, Tamil Nadu',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1568572933382-74d440642117?w=800&h=600&fit=crop'
  },
  {
    name: 'Whiskers',
    species: 'Cat',
    breed: 'Tabby',
    age: 2,
    gender: 'Male',
    description: 'Whiskers is a charming Tabby cat with a playful and affectionate personality. He loves to chase toys and curl up in cozy spots. Whiskers is litter-trained and would be perfect for apartment living!',
    vaccinationStatus: 'Fully Vaccinated',
    location: 'Thanjavur, Tamil Nadu',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1529778873920-4da4926a72c2?w=800&h=600&fit=crop'
  },
  {
    name: 'Coco',
    species: 'Bird',
    breed: 'Cockatiel',
    age: 1,
    gender: 'Female',
    description: 'Coco is a beautiful and friendly Cockatiel who loves to whistle and interact with people. She is very social and enjoys being out of her cage. Coco would be perfect for someone looking for a feathered companion!',
    vaccinationStatus: 'Not Vaccinated',
    location: 'Kanchipuram, Tamil Nadu',
    price: 8000,
    image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800&h=600&fit=crop'
  },
  {
    name: 'Fluffy',
    species: 'Rabbit',
    breed: 'Holland Lop',
    age: 1,
    gender: 'Female',
    description: 'Fluffy is an adorable Holland Lop rabbit with soft fur and floppy ears. She is gentle, friendly, and loves to be petted. Fluffy is litter-trained and would make a wonderful pet for families with children!',
    vaccinationStatus: 'Partially Vaccinated',
    location: 'Karur, Tamil Nadu',
    price: 6000,
    image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=800&h=600&fit=crop'
  },
  {
    name: 'Shadow',
    species: 'Cat',
    breed: 'Black Cat',
    age: 3,
    gender: 'Male',
    description: 'Shadow is a sleek black cat with a mysterious and independent personality. He is affectionate on his own terms and loves to explore. Shadow is perfect for someone who appreciates a cat with character!',
    vaccinationStatus: 'Fully Vaccinated',
    location: 'Dindigul, Tamil Nadu',
    price: 10000,
    image: 'https://images.unsplash.com/photo-1529257414772-1960b7bea4eb?w=800&h=600&fit=crop'
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing pets
    await Pet.deleteMany({});
    console.log('Cleared existing pets');

    // Find or create demo shelter user
    let shelter = await User.findOne({ email: 'demo@shelter.com' });
    
    if (!shelter) {
      shelter = await User.create({
        name: 'Demo Shelter',
        email: 'demo@shelter.com',
        password: 'demo123',
        role: 'shelter',
        phone: '555-0100',
        address: '123 Shelter Street, Pet City'
      });
      console.log('Created demo shelter user');
    }

    // Add demo pets
    const petsWithShelter = demoPets.map(pet => ({
      ...pet,
      shelter: shelter._id
    }));

    await Pet.insertMany(petsWithShelter);
    console.log(`✅ Added ${demoPets.length} demo pets successfully!`);
    console.log('\nDemo Shelter Login:');
    console.log('Email: demo@shelter.com');
    console.log('Password: demo123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
