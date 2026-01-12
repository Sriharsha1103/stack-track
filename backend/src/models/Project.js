const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    immutable: true 
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  repoUrl: {
    type: String,
    required: true,
    trim: true
  },
  
  techStack: {
    type: String,
    required: true,
    enum: ['MERN', 'MEAN']
  },
  evaluation: {
    evaluatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    score: {
      type: Number,
      min: 0,
      max: 100,
      default: null
    },
    grade: {
      type: String,
      enum: ['A+', 'A', 'B+', 'B', 'C', 'D', 'F', null],
      default: null
    },
    feedback: {
      type: String,
      trim: true,
      default: null
    },
    details: {
      codeQuality: { type: Number, min: 0, max: 10 },
      projectStructure: { type: Number, min: 0, max: 10 },
      functionality: { type: Number, min: 0, max: 10 },
      documentation: { type: Number, min: 0, max: 10 }
    },
    status: {
      type: String,
      enum: ['pending', 'evaluated', 'resubmit'],
      default: 'pending'
    },
    evaluatedAt: {
      type: Date,
      default: null
    }
  },
  
  submittedAt: {
    type: Date,
    default: Date.now,
    immutable: true 
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: false 
});


module.exports = mongoose.model('Project', ProjectSchema);
