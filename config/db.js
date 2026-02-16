const mongoose = require('mongoose');
// require('dotenv').config();
const mongo_URI = process.env.MONGO_URI;

const connectDB = async ()=>{
    try{
        await mongoose.connect(mongo_URI);
        console.log(`MongoDB Connected Successfully!`);
        
    }
    catch(err)
    {
        console.error("Connection Failed!!", err.message);
        process.exit(1);
        
    }
}

module.exports = connectDB;

