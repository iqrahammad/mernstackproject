const mongoose = require('mongoose');

const housekeepingSchema = new mongoose.Schema({
  taskId: String,
  room: Number,
  assignedTo: String,
  taskType: {
    type: String,
    enum: ['cleaning', 'deep-cleaning', 'checkout-cleaning', 'inspection', 'preparation'],
    
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed', 'cancelled'],
    
  },
 
  scheduledTime:Date,
  startedAt: Date,
  completedAt:Date,
  notes: String,
  // Quality check
  inspectedBy: String,
  inspectionStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    
  },

  // Items checklist
  checklist: {
    bedMaking:Boolean,
    bathroomCleaning: Boolean,
    floorCleaning: Boolean,
    suppliesRestocked: Boolean,
    trashRemoved: Boolean,
  }
});



module.exports = mongoose.model('Housekeeping', housekeepingSchema);

