import mongoose from 'mongoose';
import dotenv from 'dotenv';
import users from './data/users.js';
import products from './data/products.js';
import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';
import connectDB from './config/db.js';

dotenv.config();

const importData = async () => {
  try {
    await connectDB({ required: true });

    console.log('[Seeder] Purging existing database collections...');
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log('[Seeder] Seeding users with hashed passwords...');
    // Use User.create so pre-save password hashing runs
    const createdUsers = await User.create(users);
    const adminUser = createdUsers[0]._id;

    console.log('[Seeder] Associating and seeding product catalog...');
    const sampleProducts = products.map((product) => ({
      ...product,
      user: adminUser,
    }));

    // Product.create runs the model's pre-save hook, which generates the
    // unique slug required by the catalog index. insertMany skips that hook.
    await Product.create(sampleProducts);

    console.log('[Seeder] ✅ Data imported successfully!');
    console.log(`[Seeder] Seeded ${createdUsers.length} users and ${sampleProducts.length} products.`);
    process.exit(0);
  } catch (error) {
    console.error(`[Seeder Error] ❌ Failed to import data: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB({ required: true });

    console.log('[Seeder] Destroying all database records...');
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log('[Seeder] ⚠️ All database records destroyed!');
    process.exit(0);
  } catch (error) {
    console.error(`[Seeder Error] ❌ Failed to destroy data: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
