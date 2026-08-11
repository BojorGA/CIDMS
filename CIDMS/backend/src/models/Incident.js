const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  incidentNumber: {
    type: String,
    unique: true,
    sparse: true
    // ✅ Remove index: true from here
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  impact: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['new', 'investigating', 'identified', 'mitigating', 'resolved', 'closed'],
    default: 'new'
  },
  category: {
    type: String,
    enum: ['security', 'operational', 'technical', 'compliance', 'service', 'other'],
    default: 'other'
  },
  source: {
    type: String,
    enum: ['internal', 'external', 'automated', 'client-reported', 'vendor'],
    default: 'internal'
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client'
  },
  affectedSystems: [{
    name: String,
    type: String,
    status: String
  }],
  rootCause: {
    type: String,
    trim: true
  },
  resolution: {
    type: String,
    trim: true
  },
  resolvedDate: {
    type: Date
  },
  closedDate: {
    type: Date
  },
  timeline: [{
    status: String,
    description: String,
    timestamp: {
      type: Date,
      default: Date.now
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
  workarounds: [{
    description: String,
    implementedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    implementedAt: {
      type: Date,
      default: Date.now
    }
  }],
  attachments: [{
    name: String,
    url: String,
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  notifications: [{
    type: String,
    recipients: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }],
    sentAt: {
      type: Date,
      default: Date.now
    }
  }],
  tags: [String],
  isDeleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Generate incident number before saving
incidentSchema.pre('save', async function(next) {
  try {
    if (!this.incidentNumber) {
      const count = await mongoose.model('Incident').countDocuments();
      this.incidentNumber = `INC-${String(count + 1).padStart(6, '0')}`;
    }
    next();
  } catch (error) {
    next(error);
  }
});

// ✅ Define indexes here only
incidentSchema.index({ incidentNumber: 1 }, { unique: true, sparse: true });
incidentSchema.index({ status: 1 });
incidentSchema.index({ priority: 1 });
incidentSchema.index({ assignedTo: 1 });
incidentSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Incident', incidentSchema);