const mongoose =  require('mongoose');
const userSchema = new mongoose.Schema({
 name:String,
 profileImage:String,

    email:String,
    contactNo:String,
    address:String,
    city:String,
    state:String,
    password:String,
    role: {
    type: String,
    enum: ['admin', 'manager', 'receptionist', 'housekeeping'],
    
  },
})
module.exports = mongoose.model('Users',userSchema);