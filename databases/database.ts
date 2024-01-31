import mongoose from 'mongoose';

const uri = 'mongodb+srv://USER:PASSWORD@HOST/';

export const connectToDatabase = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  return mongoose.connect(uri);
};
