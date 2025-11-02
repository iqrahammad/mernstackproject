const mongoose = require('mongoose');

const additionalServiceSchema = new mongoose.Schema({
  room: Number,
  guest: String,
  serviceType: {
    type: String,
    enum: ['room-service', 'laundry', 'wake-up-call', 'transportation', 'spa', 'gym', 'concierge', 'other'],
    
  },
  description: String,
  quantity: Number,
  price: Number,
  totalAmount:Number,
  status: {
    type: String,
    enum: ['requested', 'confirmed', 'in-progress', 'completed', 'cancelled'],
    
  },
  scheduledTime:Date,
  completedAt: Date,
  assignedTo: String,
  notes: String,
 
  wakeUpTime: Date,
  wakeUpConfirmed: Boolean,

  pickupLocation: String,
  destination: String,
  vehicleType: String,

});



module.exports = mongoose.model('AdditionalService', additionalServiceSchema);

