require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  // no legacy options needed for modern drivers
}).then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('MongoDB connection error:', err);
});

// User model
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  bio: String
});
const User = mongoose.model('User', userSchema);

// API route: get all users
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().lean();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// simple root
app.get('/', (req, res) => {
  res.send('MEAN Profiles API is running');
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
