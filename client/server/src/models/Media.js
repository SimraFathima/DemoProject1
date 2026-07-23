import mongoose from 'mongoose';

export const Media = mongoose.model('Media', new mongoose.Schema({
  filename: { type: String, required: true }, originalName: String, contentType: { type: String, required: true },
  size: { type: Number, required: true }, width: Number, height: Number, alt: { type: String, trim: true },
  storage: { type: String, enum: ['gridfs'], default: 'gridfs' },
}, { timestamps: true, versionKey: false }));