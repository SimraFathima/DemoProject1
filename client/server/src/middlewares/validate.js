export const validate = (schema, source = 'body') => (request, _response, next) => {
  const result = schema.safeParse(request[source]);
  if (!result.success) return next(result.error);
  request[source] = result.data;
  next();
};