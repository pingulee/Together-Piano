import { MongoClient, ServerApiVersion } from 'mongodb';

const uri = 'mongodb+srv://USER:PASSWORD@HOST/';
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

export async function connectAndPing() {
  try {
    await client.connect();
    await client.db('admin').command({ ping: 1 });
    console.log(
      'Pinged your deployment. You successfully connected to MongoDB!',
    );
  } finally {
    await client.close();
  }
}
