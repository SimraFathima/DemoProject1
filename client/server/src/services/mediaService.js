import sharp from 'sharp';
import { getBucket } from '../utils/gridfs.js';
import { Media } from '../models/Media.js';
import { AppError } from '../utils/AppError.js';

export async function createMedia(file, alt) {
  if (!file) throw new AppError('An image file is required', 400, 'FILE_REQUIRED');
  if (!file.mimetype.startsWith('image/')) throw new AppError('Only image files are supported', 415, 'UNSUPPORTED_MEDIA_TYPE');
  const optimized = await sharp(file.buffer).rotate().resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
  const filename = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9._-]/g, '-')}.webp`;
  const bucket = getBucket();
  const upload = bucket.openUploadStream(filename, { contentType: 'image/webp', metadata: { originalName: file.originalname } });
  await new Promise((resolve, reject) => { upload.once('finish', resolve); upload.once('error', reject); upload.end(optimized.data); });
  return Media.create({ _id: upload.id, filename, originalName: file.originalname, contentType: 'image/webp', size: optimized.data.length, width: optimized.info.width, height: optimized.info.height, alt });
}

export async function deleteMedia(id) {
  const media = await Media.findByIdAndDelete(id);
  if (!media) throw new AppError('Media not found', 404, 'RESOURCE_NOT_FOUND');
  await getBucket().delete(media._id);
  return media;
}