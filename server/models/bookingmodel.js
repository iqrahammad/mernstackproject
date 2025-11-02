import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  guestFullname: String,
  room:Number,
  bookedBy: String,
  checkInDate: Date,
  checkOutDate:Date,
  status: {
    type: String,
    enum: ["reserved", "checked-in", "checked-out", "cancelled"],
    
  },
  totalAmount:Number,
  paymentStatus: {
    type: String,
    enum: ["pending", "paid"],
    
  }
});

module.exports = mongoose.model("Booking", bookingSchema);
