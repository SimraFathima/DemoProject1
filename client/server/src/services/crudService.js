import { AppError } from '../utils/AppError.js';

export function createCrudService(Model) {
  return {
    list: async ({ filter = {}, page = 1, limit = 20, sort = '-createdAt' } = {}) => {
      const safeLimit = Math.min(Math.max(Number(limit) || 20, 1), 100);
      const [items, total] = await Promise.all([
        Model.find(filter).sort(sort).skip((page - 1) * safeLimit).limit(safeLimit).lean(),
        Model.countDocuments(filter),
      ]);
      return { items, total, page: Number(page), limit: safeLimit, pages: Math.ceil(total / safeLimit) };
    },
    get: async (id) => {
      const item = await Model.findById(id).lean();
      if (!item) throw new AppError('Resource not found', 404, 'RESOURCE_NOT_FOUND');
      return item;
    },
    create: (data) => Model.create(data),
    update: async (id, data) => {
      const item = await Model.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean();
      if (!item) throw new AppError('Resource not found', 404, 'RESOURCE_NOT_FOUND');
      return item;
    },
    remove: async (id) => {
      const item = await Model.findByIdAndDelete(id).lean();
      if (!item) throw new AppError('Resource not found', 404, 'RESOURCE_NOT_FOUND');
      return item;
    },
  };
}