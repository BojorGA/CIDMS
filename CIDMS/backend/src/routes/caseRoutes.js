const express = require('express');
const router = express.Router();
const { auth, checkRole } = require('../middleware/auth');
const caseController = require('../controllers/caseController');

// All routes require authentication
router.use(auth);

// Routes
router.get('/', caseController.getCases);
router.get('/stats', caseController.getStats);
router.get('/:id', caseController.getCase);
router.post('/', caseController.createCase);
router.put('/:id', caseController.updateCase);
router.delete('/:id', checkRole('admin', 'director'), caseController.deleteCase);

module.exports = router;