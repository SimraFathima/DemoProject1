import { Router } from 'express';
import { createCrudController } from '../controllers/crudController.js';
import { createCrudService } from '../services/crudService.js';
import { validate } from '../middlewares/validate.js';
import { idParams, pagination } from '../validators/common.js';

export function resourceRoutes(Model, schema, options = {}) {
  const controller = createCrudController(createCrudService(Model), options);
  const router = Router();
  router.get('/', validate(pagination, 'query'), controller.list);
  router.post('/', validate(schema), controller.create);
  router.get('/:id', validate(idParams, 'params'), controller.get);
  router.patch('/:id', validate(idParams, 'params'), validate(schema.partial()), controller.update);
  router.delete('/:id', validate(idParams, 'params'), controller.remove);
  return router;
}