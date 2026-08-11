const express = require('express');
const router = express.Router();
const dealController = require('../controllers/dealController');
const { auth } = require('../middleware/auth');

// ✅ Enable authentication for all routes
router.use(auth);

// Test route (no auth needed for testing)
router.get('/test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Deal routes are working!',
    timestamp: new Date().toISOString()
  });
});

// Get deal statistics
router.get('/stats', dealController.getDealStats);

// CRUD operations
router.route('/')
  .get(dealController.getAllDeals)
  .post(dealController.createDeal);

router.route('/:id')
  .get(dealController.getDealById)
  .put(dealController.updateDeal)
  .delete(dealController.deleteDeal);

// Add activity to deal
router.post('/:id/activities', dealController.addActivity);

module.exports = router;