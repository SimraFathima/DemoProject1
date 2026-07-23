import multer from 'multer';
import { env } from '../src/config/env.js';
import { asyncHandler } from '../src/utils/asyncHandler.js';
import { sendSuccess } from '../src/utils/apiResponse.js';
import { createMedia, deleteMedia } from '../src/services/mediaService.js';
import { Media } from '../src/models/Media.js';
import { getBucket } from '../src/utils/gridfs.js';

export const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: env.maxUploadBytes, files: 1 } });
export const mediaController = {
  list: asyncHandler(async (_req, res) => sendSuccess(res, await Media.find().sort('-createdAt').lean())),
  upload: asyncHandler(async (req, res) => sendSuccess(res, await createMedia(req.file, req.body.alt), 201)),
  stream: asyncHandler(async (req, res) => {
    const media = await Media.findById(req.params.id).lean();
    if (!media) return res.status(404).end();
    res.set({ 'Content-Type': media.contentType, 'Cache-Control': 'public, max-age=31536000, immutable' });
    getBucket().openDownloadStream(media._id).on('error', () => res.destroy()).pipe(res);
  }),
  remove: asyncHandler(async (req, res) => sendSuccess(res, await deleteMedia(req.params.id))),
};