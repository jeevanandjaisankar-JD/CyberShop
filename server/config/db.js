import mongoose from 'mongoose';

/**
 * Connect to MongoDB instance using Mongoose
 */
const connectDB = async ({ required = false } = {}) => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`[Database Error] Failed to connect: ${error.message}`);
    console.warn(`[Database Tip] If you don't have MongoDB installed locally, you can paste a free MongoDB Atlas connection string in server/.env`);
    if (required || process.env.NODE_ENV === 'production') {
      throw new Error('A MongoDB connection is required for this operation.');
    }
    return null;
  }
};

export default connectDB;
