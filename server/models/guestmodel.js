const mongoose =require ('mongoose');
const User = require('./usermodel');
const guestModelSchema = new mongoose.Schema({
 fullName: String,
    cnicNo:String,
    profileImage:String,
  email: String,
 
  contactNumber: String,
 address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  preferences: {
    bedType: {
         type: String,
         
            enum: ['Single', 'Double', 'Queen', 'King'],

         }, 

    roomView: {
         type: String,
            enum: ['Sea View', 'Garden View'], 
        }, 
    foodPreferences: { 
        type: String,
        enum: ['Vegetarian', 'Non-Vegetarian'],
      
     },
    },
    handleBy: String,
  })
module.exports =mongoose.model('Guest',guestModelSchema);