const mongoose = require('mongoose');

const complaintSchema= new mongoose.Schema({

  room:Number,

  requestedBy: String,
  requestedByType:String,
  
  requestType: {
    type: String,
    enum: ['plumbing', 'electrical', 'hvac', 'furniture', 'appliance', 'general', 'emergency'],
    
  },
  
  status: {
    type: String,
    enum: ['pending', 'assigned', 'in-progress', 'completed', 'cancelled'],
    
  },
  description: String,
  assignedTo: String,
  scheduledDate: Date,
  startedAt: Date,
  completedAt: Date,
  estimatedCost: Number,
  actualCost: Number,
  notes:String,
});


module.exports = mongoose.model('Complaint', complaintSchema);

