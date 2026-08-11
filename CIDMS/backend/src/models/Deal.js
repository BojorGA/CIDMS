const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema({
  dealNumber: {
    type: String,
    unique: true,
    sparse: true
    // ✅ Remove index: true from here - we'll use schema.index() below
  },
  name: {
    type: String,
    required: [true, 'Deal name is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  stage: {
    type: String,
    enum: ['lead', 'qualification', 'proposal', 'negotiation', 'closed-won', 'closed-lost'],
    default: 'lead'
  },
  value: {
    type: Number,
    required: [true, 'Deal value is required'],
    min: 0
  },
  currency: {
    type: String,
    default: 'USD'
  },
  probability: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  expectedCloseDate: {
    type: Date
  },
  actualCloseDate: {
    type: Date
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
  clientName: {
    type: String,
    trim: true
  },
  contactPerson: {
    name: String,
    email: String,
    phone: String
  },
  products: [{
    name: String,
    quantity: Number,
    price: Number,
    total: Number
  }],
  competition: {
    type: String,
    trim: true
  },
  nextStep: {
    type: String,
    trim: true
  },
  nextStepDate: {
    type: Date
  },
  notes: {
    type: String,
    trim: true
  },
  activities: [{
    action: String,
    description: String,
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    performedAt: {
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

// Generate deal number before saving
dealSchema.pre('save', async function(next) {
  try {
    if (!this.dealNumber) {
      const count = await mongoose.model('Deal').countDocuments();
      this.dealNumber = `DEAL-${String(count + 1).padStart(6, '0')}`;
    }
    
    // Auto-calculate probability based on stage
    const stageProbability = {
      'lead': 10,
      'qualification': 25,
      'proposal': 50,
      'negotiation': 75,
      'closed-won': 100,
      'closed-lost': 0
    };
    this.probability = stageProbability[this.stage] || 0;
    
    next();
  } catch (error) {
    next(error);
  }
});

// ✅ Define indexes here only (remove from schema fields)
dealSchema.index({ dealNumber: 1 }, { unique: true, sparse: true });
dealSchema.index({ stage: 1 });
dealSchema.index({ assignedTo: 1 });
dealSchema.index({ clientId: 1 });
dealSchema.index({ expectedCloseDate: 1 });
dealSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Deal', dealSchema);