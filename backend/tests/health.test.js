const request = require('supertest');

// Simple smoke test for the health check endpoint used by ALB / Kubernetes probes
describe('Health Check API', () => {
  it('GET /api/health should return status UP', async () => {
    const express = require('express');
    const healthRoutes = require('../routes/healthRoutes');
    const app = express();
    app.use('/api/health', healthRoutes);

    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('UP');
  });
});
