const mongoose =  require('mongoose');
const dbconnection = async () =>{
    try {
       await mongoose.connect('mongodb+srv://iqraaptech001_db_user:Hajrahoorain7860@cluster0.xyc0fjb.mongodb.net/');
        console.log('database connection successfully');
    } catch (error) {
        console.log(error);
    }
}
module.exports = dbconnection;