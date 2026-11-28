import { MongoClient } from 'mongodb';

const client = new MongoClient("mongodb+srv://nikhilgopalakrishnan673_db_user:eONKZIwjjvc6EJRG@cluster0.xjjqhsc.mongodb.net/");

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}