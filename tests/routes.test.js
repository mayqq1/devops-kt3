const request = require('supertest');
const { app, registry } = require('../src/app');

describe('HTTP routes and Prometheus metrics', () => {
  test('GET / returns the project name', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.text).toBe('DevOps Final Project');
  });
  
  
  
  test('GET /health returns an ok status', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  test('GET /metrics exposes default and HTTP request metrics', async () => {
    await request(app).get('/');
    const response = await request(app).get('/metrics');

    expect(response.status).toBe(200);
    expect(response.text).toContain('process_cpu_user_seconds_total');
    expect(response.text).toContain('http_requests_total');
    expect(response.text).toContain('route="/"');
    expect(response.headers['content-type']).toContain(registry.contentType);
  });
});
