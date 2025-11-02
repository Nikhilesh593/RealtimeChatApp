import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

// DATABASE_URL is expected to be a MongoDB connection string (mongodb+srv or mongodb://)
const uri = process.env.DATABASE_URL;
if (!uri) {
  throw new Error(
    "Missing or empty DATABASE_URL environment variable.\n" +
      "Create a .env file (see .env.example) or set DATABASE_URL in your environment.\n" +
      "Example: DATABASE_URL=mongodb+srv://user:pass@cluster0.example.mongodb.net/mydb"
  );
}

const client = new MongoClient(uri);
let db;
let messagesCollection;
let tokensCollection;

export const initializeDB = async () => {
  // Connect and initialize collections + indexes
  await client.connect();
  // If the connection string specifies a default database, use it; otherwise use 'chat-app'
  db = client.db();

  messagesCollection = db.collection("messages");
  tokensCollection = db.collection("tokens");

  // Create indexes
  await tokensCollection.createIndex({ token: 1 }, { unique: true });
  await messagesCollection.createIndex({ token: 1, date: 1 });
};

export const getCollections = () => ({ messages: messagesCollection, tokens: tokensCollection });

export const closeDB = async () => {
  await client.close();
};
