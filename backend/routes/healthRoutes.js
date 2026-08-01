const express = require('express');
const router = express.Router();

// Used by ALB Target Group health checks & Kubernetes liveness/readiness probes
router.get('/', (req, res) => {
  res.status(200).json({ status: 'UP', timestamp: new Date().toISOString() });
});

module.exports = router;
