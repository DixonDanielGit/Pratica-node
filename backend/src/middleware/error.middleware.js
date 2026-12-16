export const errorHandler = (err, req, res, next) => {
  // 1. Imprime el error en tu terminal para que sepas exactamente dónde falló
  console.error(err.stack || err);

  // 2. Toma el código de estado del error, o usa 500 por defecto
  const statusCode = err.status || 500;

  // 3. Toma el mensaje del error, o usa uno genérico
  const message = err.message || "Error interno del servidor";

  // 4. Responde siempre con un JSON limpio al cliente
  res.status(statusCode).json({ error: message });
};
