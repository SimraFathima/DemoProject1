import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { notifyContact } from '../services/mailService.js';

export function createCrudController(service, options = {}) {
  const filter = options.filter ?? (() => ({}));
  return {
    list: asyncHandler(async (request, response) => sendSuccess(response, await service.list({ filter: filter(request), page: request.query.page, limit: request.query.limit, sort: request.query.sort ?? options.sort }))),
    get: asyncHandler(async (request, response) => sendSuccess(response, await service.get(request.params.id))),
    create: asyncHandler(async (request, response) => {
      const item = await service.create(request.body);
      if (options.notifyContact) await notifyContact(item);
      return sendSuccess(response, item, 201);
    }),
    update: asyncHandler(async (request, response) => sendSuccess(response, await service.update(request.params.id, request.body))),
    remove: asyncHandler(async (request, response) => sendSuccess(response, await service.remove(request.params.id))),
  };
}