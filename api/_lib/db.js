import { MongoClient } from 'mongodb';

const DEFAULT_DB_NAME = 'salsabeel_nursery';

// Global cache to reuse MongoDB connection across Vercel Serverless invocations
const globalCache = globalThis.__salsabeelMongoCache ?? {
  client: null,
  db: null,
  promise: null,
};

globalThis.__salsabeelMongoCache = globalCache;

/**
 * Connects to MongoDB Atlas and reuses the cached connection between serverless calls.
 * @returns {Promise<{ client: MongoClient, db: import('mongodb').Db }>}
 */
export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('Missing MONGODB_URI environment variable.');
  }

  const dbName = process.env.MONGODB_DB || DEFAULT_DB_NAME;

  if (globalCache.client && globalCache.db) {
    return { client: globalCache.client, db: globalCache.db };
  }

  if (!globalCache.promise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      minPoolSize: 1,
      serverSelectionTimeoutMS: 5000,
    });

    globalCache.promise = client
      .connect()
      .then((connectedClient) => {
        const db = connectedClient.db(dbName);
        globalCache.client = connectedClient;
        globalCache.db = db;
        return { client: connectedClient, db };
      })
      .catch((err) => {
        globalCache.promise = null;
        throw err;
      });
  }

  return globalCache.promise;
}

/**
 * Closes the cached MongoDB connection (used by CLI scripts like seed.js).
 */
export async function closeDatabaseConnection() {
  if (globalCache.client) {
    await globalCache.client.close();
    globalCache.client = null;
    globalCache.db = null;
    globalCache.promise = null;
  }
}
