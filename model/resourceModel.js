const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstname:String,
    lastname:String,
    email:String,
    password:Number
})

module.exports= mongoose.model('users', userSchema);