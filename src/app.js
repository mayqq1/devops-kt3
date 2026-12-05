const express = require('express');
const promClient = require('prom-client');

const app = express();
const registry = new promClient.Registry();

promClient.collectDefaultMetrics({ register: registry });

const requestsTotal = new promClient.Counter({
  name: 'http_requests_total',
  help: 'Total number of completed HTTP requests',
  labelNames: ['method', 'route', 'status_code'],
  registers: [registry],
});

app.use((request, response, next) => {
  response.on('finish', () => {
    requestsTotal.inc({
      method: request.method,
      route: request.route ? request.route.path : request.path,
      status_code: String(response.statusCode),
    });
  });
  next();
});

app.get('/', (_request, response) => {
  response.type('text/plain').send('DevOps Final Project');
});

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' });
});

app.get('/metrics', async (_request, response, next) => {
  try {
    response.set('Content-Type', registry.contentType);
    response.end(await registry.metrics());
  } catch (error) {
    next(error);
  }
});

module.exports = { app, registry };
