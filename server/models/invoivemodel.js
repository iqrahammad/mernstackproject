const mongoose = require('mongoose');

const billingSchema = new mongoose.Schema({

  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true
  },
  guest: String,
  
  charges: {
    roomCharges:Number,
    serviceCharges: Number,
    tax: {
      gst: Number,
      serviceTax:Number 
    },
    additionalServices:Number,
    lateCheckout: Number, 
    damages: Number 
  },
  subtotal: Number,
  totalAmount: Number,
  discount: Number, 
  finalAmount: Number,
 
  paymentStatus: {
    type: String,
    enum: ['pending',  'paid' ],
  
  },
  payments: [{
    amount:Number,
    paymentMethod: {
      type: String,
      enum: ['cash', 'card', 'netbanking', 'cheque'],
      
    },
    paidAt:Date,
    handleBy: String,
  }],
  
  invoiceDate:Date,
 
  issuedBy:String,
  

});


