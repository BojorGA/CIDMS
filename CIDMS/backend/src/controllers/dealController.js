const Deal = require('../models/Deal');

// Get all deals
exports.getAllDeals = async (req, res) => {
  try {
    const deals = await Deal.find({ isDeleted: false })
      .populate('assignedTo', 'fullName email username')
      .populate('createdBy', 'fullName email username')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      deals,
      total: deals.length
    });
  } catch (error) {
    console.error('Error in getAllDeals:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching deals',
      error: error.message
    });
  }
};

// Get single deal
exports.getDealById = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id)
      .populate('assignedTo', 'fullName email username')
      .populate('createdBy', 'fullName email username');

    if (!deal || deal.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }

    res.status(200).json({
      success: true,
      deal
    });
  } catch (error) {
    console.error('Error in getDealById:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching deal',
      error: error.message
    });
  }
};

// Create new deal - WITH BETTER ERROR HANDLING
exports.createDeal = async (req, res) => {
  try {
    console.log('📝 Creating deal with data:', JSON.stringify(req.body, null, 2));
    console.log('👤 User:', req.user ? req.user._id : 'No user');

    // Validate required fields
    if (!req.body.name) {
      return res.status(400).json({
        success: false,
        message: 'Deal name is required'
      });
    }

    if (!req.body.value) {
      return res.status(400).json({
        success: false,
        message: 'Deal value is required'
      });
    }

    // Prepare deal data
    const dealData = {
      name: req.body.name,
      description: req.body.description || '',
      stage: req.body.stage || 'lead',
      value: parseFloat(req.body.value) || 0,
      currency: req.body.currency || 'USD',
      probability: parseInt(req.body.probability) || 0,
      expectedCloseDate: req.body.expectedCloseDate || null,
      assignedTo: req.body.assignedTo || req.user?._id,
      createdBy: req.user?._id,
      clientName: req.body.clientName || '',
      contactPerson: {
        name: req.body.contactPerson?.name || '',
        email: req.body.contactPerson?.email || '',
        phone: req.body.contactPerson?.phone || ''
      },
      products: req.body.products || [],
      competition: req.body.competition || '',
      nextStep: req.body.nextStep || '',
      nextStepDate: req.body.nextStepDate || null,
      notes: req.body.notes || '',
      activities: [{
        action: 'created',
        description: 'Deal created',
        performedBy: req.user?._id,
        performedAt: new Date()
      }]
    };

    console.log('📦 Prepared deal data:', JSON.stringify(dealData, null, 2));

    const newDeal = new Deal(dealData);
    await newDeal.save();

    console.log('✅ Deal created successfully:', newDeal.dealNumber);

    const populatedDeal = await Deal.findById(newDeal._id)
      .populate('assignedTo', 'fullName email username')
      .populate('createdBy', 'fullName email username');

    res.status(201).json({
      success: true,
      message: 'Deal created successfully',
      deal: populatedDeal
    });
  } catch (error) {
    console.error('❌ Error in createDeal:', error);
    console.error('❌ Error stack:', error.stack);
    
    // Send detailed error response
    res.status(500).json({
      success: false,
      message: 'Error creating deal',
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// Update deal
exports.updateDeal = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);
    
    if (!deal || deal.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }

    const updatedDeal = await Deal.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    .populate('assignedTo', 'fullName email username')
    .populate('createdBy', 'fullName email username');

    res.status(200).json({
      success: true,
      message: 'Deal updated successfully',
      deal: updatedDeal
    });
  } catch (error) {
    console.error('Error in updateDeal:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating deal',
      error: error.message
    });
  }
};

// Delete deal
exports.deleteDeal = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);
    
    if (!deal || deal.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }

    deal.isDeleted = true;
    await deal.save();

    res.status(200).json({
      success: true,
      message: 'Deal deleted successfully'
    });
  } catch (error) {
    console.error('Error in deleteDeal:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting deal',
      error: error.message
    });
  }
};

// Get deal statistics
exports.getDealStats = async (req, res) => {
  try {
    const total = await Deal.countDocuments({ isDeleted: false });
    const byStage = await Deal.aggregate([
      { $match: { isDeleted: false } },
      { $group: { _id: '$stage', count: { $sum: 1 } } }
    ]);
    const totalValue = await Deal.aggregate([
      { $match: { isDeleted: false, stage: { $ne: 'closed-lost' } } },
      { $group: { _id: null, total: { $sum: '$value' } } }
    ]);

    res.status(200).json({
      success: true,
      stats: {
        total,
        byStage,
        totalPipelineValue: totalValue[0]?.total || 0
      }
    });
  } catch (error) {
    console.error('Error in getDealStats:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
};

// Add activity
exports.addActivity = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);
    
    if (!deal || deal.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }

    deal.activities.push({
      action: req.body.action,
      description: req.body.description,
      performedBy: req.user?._id,
      performedAt: new Date()
    });

    await deal.save();

    res.status(200).json({
      success: true,
      message: 'Activity added successfully',
      deal
    });
  } catch (error) {
    console.error('Error in addActivity:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding activity',
      error: error.message
    });
  }
};