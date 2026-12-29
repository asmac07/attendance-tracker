import mongoose from "mongoose";

const RETRY_DELAY = 5000;

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 30000,
    });

    console.log(`MongoDB connected: ${connection.connection.name}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    console.log("Trying again in 5 seconds...");
    setTimeout(connectDB, RETRY_DELAY);
  }
};

export default connectDB;