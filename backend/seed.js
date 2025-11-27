require('dotenv').config();
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mean_profiles';

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  bio: String
});
const User = mongoose.model('User', userSchema);

const users = [
  { name: 'Mazen Hossam', email: 'mazen@example.com', bio: 'Full-stack developer and .NET enthusiast.' },
  { name: 'Amina Saleh', email: 'amina@example.com', bio: 'Frontend dev who loves Angular and clean UI.' },
  { name: 'Khaled Ibrahim', email: 'khaled@example.com', bio: 'Backend developer, MongoDB fan and APIs lover.' },
  { name: 'Sara Ali', email: 'sara@example.com', bio: 'UI/UX designer and part-time photographer.' }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding');
    await User.deleteMany({});
    await User.insertMany(users);
    console.log('Seeded users successfully');
    mongoose.disconnect();
  } catch (err) {
    console.error('Seeding error', err);
  }
}

seed();
