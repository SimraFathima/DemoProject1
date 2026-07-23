import mongoose from 'mongoose';

export function getBucket() {
  if (mongoose.connection.readyState !== 1) throw new Error('MongoDB is not connected');
  return new mongoose.mongo.GridFSBucket(mongoose.connection.db, { bucketName: 'media' });
}