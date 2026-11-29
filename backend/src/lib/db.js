import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://nikhilgopalakrishnan673_db_user:eONKZIwjjvc6EJRG@cluster0.xjjqhsc.mongodb.net/";

export async function connectToMongoDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("You successfully connected to MongoDB!");
  } catch (err) {
    console.dir(err);
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await mongoose.disconnect();
}