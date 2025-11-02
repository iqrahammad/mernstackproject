const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: Number,
  roomImage: String,
  roomType: {
    type: String,
    enum: ['single', 'double', 'deluxe'],
  
  },
  floor: Number,
  status: {
    type: String,
    enum: ['available', 'occupied', 'cleaning', 'maintenance', 'reserved'],
  
  },
  pricing: {
    baseRate:Number,
    peakRate: Number,
    weekendRate: Number,
  },
  amenities: [{
    type: String,
    enum: ['wifi', 'tv', 'minibar', 'air conditioning', 'coffee maker']
  }],
  bedType: {
    type: String,
    enum: ['single', 'double', 'queen', 'king', 'twin'],
    
  },
  smokingAllowed:Boolean, 
  
  view: {
    type: String,
    enum: ['ocean', 'garden', 'city', 'mountain', 'none']
  },
  description: String,
  images: String,
  notes: String,
  
});


module.exports = mongoose.model('Room', roomSchema);

