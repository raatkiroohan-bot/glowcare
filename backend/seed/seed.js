require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const { ensureSrvDns } = require('../config/db');
const Product = require('../models/Product');
const seedProducts = require('../data/products');

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/glowcare';
  try {
    ensureSrvDns(uri);
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('Could not connect to MongoDB:', err.message);
    console.error('Start MongoDB (e.g. `mongod`) and run `npm run seed` again.');
    process.exit(1);
  }
  await Product.deleteMany({});
  const inserted = await Product.insertMany(seedProducts);
  console.log(`Seeded ${inserted.length} products.`);
  await mongoose.disconnect();
  process.exit(0);
}

seed();
