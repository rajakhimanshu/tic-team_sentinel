import mongoose from "mongoose";

const connectToDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || "mongodb+srv://aayushrathorexezovate_db_user:4FkkguCPa0YY7lNr@cluster0.gdo1nzh.mongodb.net/?appName=Cluster0";
    
    const connection = await mongoose.connect(mongoUri);

    console.log(`✅ Connected to MongoDB: ${connection.connection.host}`);
    return connection;
  } catch (error) {
    console.error(`❌ Database connection failed: ${error.message}`);
    process.exit(1);
  }
};

export default connectToDatabase;
