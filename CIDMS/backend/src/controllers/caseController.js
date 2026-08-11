// backend/src/controllers/caseController.js
const Case = require('../models/Case');

// Helper function to validate ObjectId
const isValidObjectId = (id) => {
  return /^[0-9a-fA-F]{24}$/.test(id);
};

// Helper function to clean case data
const cleanCaseData = (data) => {
  const cleanData = { ...data };
  
  // Remove assignedTo if it's not a valid ObjectId
  if (cleanData.assignedTo) {
    if (!isValidObjectId(cleanData.assignedTo)) {
      delete cleanData.assignedTo;
    }
  }
  
  // Remove any fields that are empty strings
  Object.keys(cleanData).forEach(key => {
    if (cleanData[key] === '' || cleanData[key] === null || cleanData[key] === undefined) {
      delete cleanData[key];
    }
  });
  
  return cleanData;
};

// Get all cases
const getCases = async (req, res) => {
  try {
    const cases = await Case.find({ createdBy: req.user._id })
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(cases);
  } catch (error) {
    console.error('Error fetching cases:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching cases',
      error: error.message 
    });
  }
};

// Get case statistics
const getStats = async (req, res) => {
  try {
    const stats = await Case.aggregate([
      { $match: { createdBy: req.user._id } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          open: { 
            $sum: { 
              $cond: [{ $eq: ['$status', 'open'] }, 1, 0] 
            } 
          },
          inProgress: { 
            $sum: { 
              $cond: [{ $eq: ['$status', 'in-progress'] }, 1, 0] 
            } 
          },
          resolved: { 
            $sum: { 
              $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0] 
            } 
          },
          closed: { 
            $sum: { 
              $cond: [{ $eq: ['$status', 'closed'] }, 1, 0] 
            } 
          }
        }
      }
    ]);

    const result = stats.length > 0 ? stats[0] : {
      total: 0,
      open: 0,
      inProgress: 0,
      resolved: 0,
      closed: 0
    };

    delete result._id;
    res.json(result);
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching stats',
      error: error.message 
    });
  }
};

// Get single case
const getCase = async (req, res) => {
  try {
    const caseItem = await Case.findOne({ 
      _id: req.params.id,
      createdBy: req.user._id 
    })
    .populate('assignedTo', 'name email')
    .populate('createdBy', 'name email')
    .populate('comments.user', 'name email');

    if (!caseItem) {
      return res.status(404).json({ 
        success: false,
        message: 'Case not found' 
      });
    }

    res.json(caseItem);
  } catch (error) {
    console.error('Error fetching case:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching case',
      error: error.message 
    });
  }
};

// Create new case
const createCase = async (req, res) => {
  try {
    // Clean the data before saving
    const cleanData = cleanCaseData(req.body);
    
    // Add the current user as createdBy
    cleanData.createdBy = req.user._id;
    
    console.log('📝 Creating case with data:', cleanData);
    
    const newCase = new Case(cleanData);
    await newCase.save();

    await newCase.populate('createdBy', 'name email');
    await newCase.populate('assignedTo', 'name email');

    res.status(201).json({
      success: true,
      data: newCase,
      message: 'Case created successfully'
    });
  } catch (error) {
    console.error('Error creating case:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error creating case',
      error: error.message 
    });
  }
};

// Update case
const updateCase = async (req, res) => {
  try {
    // Clean the data before updating
    const cleanData = cleanCaseData(req.body);
    cleanData.updatedAt = Date.now();
    
    const caseItem = await Case.findOneAndUpdate(
      { 
        _id: req.params.id,
        createdBy: req.user._id 
      },
      cleanData,
      { 
        new: true,
        runValidators: true 
      }
    )
    .populate('assignedTo', 'name email')
    .populate('createdBy', 'name email');

    if (!caseItem) {
      return res.status(404).json({ 
        success: false,
        message: 'Case not found or you do not have permission to update it' 
      });
    }

    res.json({
      success: true,
      data: caseItem,
      message: 'Case updated successfully'
    });
  } catch (error) {
    console.error('Error updating case:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error updating case',
      error: error.message 
    });
  }
};

// Delete case
const deleteCase = async (req, res) => {
  try {
    const caseItem = await Case.findOneAndDelete({ 
      _id: req.params.id,
      createdBy: req.user._id 
    });

    if (!caseItem) {
      return res.status(404).json({ 
        success: false,
        message: 'Case not found or you do not have permission to delete it' 
      });
    }

    res.json({ 
      success: true,
      message: 'Case deleted successfully' 
    });
  } catch (error) {
    console.error('Error deleting case:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error deleting case',
      error: error.message 
    });
  }
};

module.exports = {
  getCases,
  getStats,
  getCase,
  createCase,
  updateCase,
  deleteCase
};