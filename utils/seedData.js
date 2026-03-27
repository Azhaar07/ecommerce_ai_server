const mongoose = require('mongoose');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const { env } = require('../config/env');
const { connectDB, disconnectDB } = require('../db/connectDB');
const User = require('../models/User');
const Product = require('../models/Product');

// Sample data
const sampleAdmin = {
  name: 'Admin User',
  email: 'admin@ecommerce.com',
  password: 'admin123',
  role: 'admin'
};

const sampleProducts = [
  {
    name: 'iPhone 15 Pro',
    description: 'The most advanced iPhone ever with A17 Pro chip, titanium design, and 48MP camera system.',
    price: 999.99,
    category: 'Electronics',
    images: ['/images/iPhone.jpg'],
    stock: 50
  },
  {
    name: 'MacBook Pro 16"',
    description: 'Supercharged by M3 Pro or M3 Max, MacBook Pro delivers extraordinary performance.',
    price: 2499.99,
    category: 'Electronics',
    images: ['/images/mac.jpg'],
    stock: 30
  },
  {
    name: 'iPad Pro 12.9"',
    description: 'The ultimate iPad experience with M2 chip, Liquid Retina XDR display, and 5G capability.',
    price: 1099.99,
    category: 'Electronics',
    images: ['/images/ipadpro.jpg'],
    stock: 40
  },
  {
    name: 'Apple Watch Ultra',
    description: 'The most rugged and capable Apple Watch ever, designed for exploration and adventure.',
    price: 799.99,
    category: 'Electronics',
    images: ['/images/watchultra.jpg'],
    stock: 25
  },
  {
    name: 'AirPods Pro',
    description: 'Active Noise Cancellation, Transparency mode, and Spatial Audio with dynamic head tracking.',
    price: 249.99,
    category: 'Electronics',
    images: ['/images/airpodsp.jpg'],
    stock: 100
  },
  {
    name: 'AirTag',
    description: 'Keep track of your keys, wallet, luggage, backpack, and more, all in the Find My app.',
    price: 29.99,
    category: 'Accessories',
    images: ['/images/airtag.jpg'],
    stock: 200
  },
  {
    name: 'MagSafe Charger',
    description: 'The MagSafe Charger makes wireless charging a snap with perfectly aligned magnets.',
    price: 39.99,
    category: 'Accessories',
    images: ['/images/charger.jpg'],
    stock: 150
  },
  {
    name: 'Studio Display',
    description: 'A 27-inch 5K Retina display with 12MP Ultra Wide camera and studio-quality mics.',
    price: 1599.99,
    category: 'Electronics',
    images: ['/images/studiodis.jpg'],
    stock: 15
  },
  {
    name: 'iPhone 17 Case',
    description: 'Premium silicone case with MagSafe compatibility for ultimate protection.',
    price: 49.99,
    category: 'Accessories',
    images: ['/images/17case.png'],
    stock: 75
  }
];

/**
 * Seed database with sample data
 */
const seedData = async () => {
  try {
    // Connect to database
    await connectDB();

    console.log('Starting database seeding...\n');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create(sampleAdmin);
    console.log(`Created admin user: ${admin.email}`);

    // Create sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`Created ${products.length} sample products`);

    console.log('\nSeeding completed successfully!');
    console.log('\nSample Credentials:');
    console.log('  Email: admin@ecommerce.com');
    console.log('  Password: admin123');

  } catch (error) {
    console.error('Error seeding database:', error.message);
  } finally {
    await disconnectDB();
    process.exit(0);
  }
};

// Run seeding
seedData();
