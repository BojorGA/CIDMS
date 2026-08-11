const express = require('express');
const router = express.Router();
const incidentController = require('../controllers/incidentController');
const { auth } = require('../middleware/auth');

// All routes require authentication (comment out for testing)
// router.use(auth);

// Get incident statistics
router.get('/stats', incidentController.getIncidentStats);

// CRUD operations
router.route('/')
  .get(incidentController.getAllIncidents)
  .post(incidentController.createIncident);

router.route('/:id')
  .get(incidentController.getIncidentById)
  .put(incidentController.updateIncident)
  .delete(incidentController.deleteIncident);

// Add workaround to incident
router.post('/:id/workarounds', incidentController.addWorkaround);

module.exports = router;