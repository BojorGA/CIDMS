const Incident = require('../models/Incident');

// Get all incidents
exports.getAllIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find({ isDeleted: false })
      .populate('assignedTo', 'fullName email username')
      .populate('createdBy', 'fullName email username');
    
    res.status(200).json({
      success: true,
      incidents
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching incidents',
      error: error.message
    });
  }
};

// Get incident by ID
exports.getIncidentById = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id)
      .populate('assignedTo', 'fullName email username')
      .populate('createdBy', 'fullName email username');
    
    if (!incident || incident.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found'
      });
    }
    
    res.status(200).json({
      success: true,
      incident
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching incident',
      error: error.message
    });
  }
};

// Create incident
exports.createIncident = async (req, res) => {
  try {
    const incident = new Incident({
      ...req.body,
      createdBy: req.user?._id || '67a9b8c9d0e1f2a3b4c5d6e7'
    });
    await incident.save();
    
    res.status(201).json({
      success: true,
      message: 'Incident created successfully',
      incident
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating incident',
      error: error.message
    });
  }
};

// Update incident
exports.updateIncident = async (req, res) => {
  try {
    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!incident || incident.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Incident updated successfully',
      incident
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating incident',
      error: error.message
    });
  }
};

// Delete incident
exports.deleteIncident = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);
    
    if (!incident || incident.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found'
      });
    }
    
    incident.isDeleted = true;
    await incident.save();
    
    res.status(200).json({
      success: true,
      message: 'Incident deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting incident',
      error: error.message
    });
  }
};

// Get incident statistics
exports.getIncidentStats = async (req, res) => {
  try {
    const total = await Incident.countDocuments({ isDeleted: false });
    const byStatus = await Incident.aggregate([
      { $match: { isDeleted: false } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    res.status(200).json({
      success: true,
      stats: {
        total,
        byStatus
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
};

// Add workaround
exports.addWorkaround = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);
    
    if (!incident || incident.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found'
      });
    }
    
    incident.workarounds = incident.workarounds || [];
    incident.workarounds.push({
      description: req.body.description,
      implementedBy: req.user?._id || '67a9b8c9d0e1f2a3b4c5d6e7',
      implementedAt: new Date()
    });
    
    await incident.save();
    
    res.status(200).json({
      success: true,
      message: 'Workaround added successfully',
      incident
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding workaround',
      error: error.message
    });
  }
};