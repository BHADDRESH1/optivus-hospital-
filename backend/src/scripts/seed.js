import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Item from '../models/Item.js';

dotenv.config();

const seedData = async () => {
  try {
    // Connect to database
    console.log('Connecting to MongoDB...');
    console.log('MONGO_URI:', process.env.MONGO_URI ? 'Set' : 'Not set');
    await connectDB(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Item.deleteMany({});
    console.log('Existing data cleared');

    // Create sample users
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const users = [
      {
        name: 'Admin User',
        email: 'admin@optivus.com',
        password: hashedPassword,
        role: 'admin',
        department: 'Administration',
        whatsapp: '+1 555 0100',
        status: 'Active'
      },
      {
        name: 'John Doe',
        email: 'john@optivus.com',
        password: hashedPassword,
        role: 'Technician',
        department: 'Radiology',
        whatsapp: '+1 555 0101',
        status: 'Active'
      },
      {
        name: 'Sarah Smith',
        email: 'sarah@optivus.com',
        password: hashedPassword,
        role: 'Supervisor',
        department: 'ICU/Critical',
        whatsapp: '+1 555 0102',
        status: 'Active'
      },
      {
        name: 'Mike Ross',
        email: 'mike@optivus.com',
        password: hashedPassword,
        role: 'Technician',
        department: 'Surgery',
        whatsapp: '+1 555 0103',
        status: 'Active'
      },
      {
        name: 'Dr. Chief',
        email: 'chief@optivus.com',
        password: hashedPassword,
        role: 'Hospital Head',
        department: 'Administration',
        whatsapp: '+1 555 0104',
        status: 'Active'
      }
    ];

    console.log('Creating users...');
    const createdUsers = await User.insertMany(users);
    console.log(`Created ${createdUsers.length} users`);

    // Create sample items
    const items = [
      {
        name: 'MRI Scanner GE-300',
        description: 'High-resolution MRI scanner for radiology department',
        owner: createdUsers[0]._id
      },
      {
        name: 'Ventilator Hamilton C1',
        description: 'ICU ventilator for critical care patients',
        owner: createdUsers[1]._id
      },
      {
        name: 'X-Ray Machine',
        description: 'Digital X-Ray machine for diagnostic imaging',
        owner: createdUsers[0]._id
      },
      {
        name: 'Anesthesia Workstation',
        description: 'Complete anesthesia delivery system for surgery',
        owner: createdUsers[2]._id
      },
      {
        name: 'Defibrillator',
        description: 'Portable defibrillator for emergency response',
        owner: createdUsers[1]._id
      }
    ];

    console.log('Creating items...');
    const createdItems = await Item.insertMany(items);
    console.log(`Created ${createdItems.length} items`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample Users:');
    console.log('  Admin:        admin@optivus.com / password123');
    console.log('  Technician:   john@optivus.com / password123');
    console.log('  Supervisor:   sarah@optivus.com / password123');
    console.log('  Technician:   mike@optivus.com / password123');
    console.log('  Hospital Head: chief@optivus.com / password123');
    
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error seeding database:', error.message);
    if (error.message.includes('ECONNREFUSED') || error.message.includes('connect')) {
      console.error('\n⚠️  MongoDB is not running or connection failed!');
      console.error('\nPlease choose one of these options:');
      console.error('1. Install MongoDB locally: https://www.mongodb.com/try/download/community');
      console.error('2. Use MongoDB Atlas (free cloud): https://www.mongodb.com/cloud/atlas/register');
      console.error('3. Use Docker: docker compose up -d mongo');
      console.error('\nSee SETUP.md for detailed instructions.');
    }
    process.exit(1);
  }
};

seedData();

