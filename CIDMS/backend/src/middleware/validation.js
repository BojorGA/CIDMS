const { body, validationResult } = require('express-validator');

// Validation middleware
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }
  next();
};

// Case validation rules
exports.validateCase = [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('category').isIn(['technical', 'billing', 'general', 'complaint', 'feature'])
    .withMessage('Invalid category'),
  body('priority').optional().isIn(['low', 'medium', 'high', 'critical'])
    .withMessage('Invalid priority'),
  body('status').optional().isIn(['open', 'in-progress', 'pending', 'resolved', 'closed'])
    .withMessage('Invalid status'),
  exports.validate
];

// Deal validation rules
exports.validateDeal = [
  body('name').notEmpty().withMessage('Deal name is required'),
  body('value').isNumeric().withMessage('Value must be a number'),
  body('clientId').notEmpty().withMessage('Client is required'),
  body('stage').optional().isIn(['lead', 'qualification', 'proposal', 'negotiation', 'closed-won', 'closed-lost'])
    .withMessage('Invalid stage'),
  exports.validate
];

// Incident validation rules
exports.validateIncident = [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('category').isIn(['security', 'operational', 'technical', 'compliance', 'service', 'other'])
    .withMessage('Invalid category'),
  body('priority').optional().isIn(['low', 'medium', 'high', 'critical'])
    .withMessage('Invalid priority'),
  body('impact').optional().isIn(['low', 'medium', 'high', 'critical'])
    .withMessage('Invalid impact'),
  exports.validate
];