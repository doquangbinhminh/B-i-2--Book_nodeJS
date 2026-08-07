const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    userName: String,
    email: String,
    password:String,
    dateOfBirth:Date,
    role: {
    type: String,
    default: "user",
},  
     refreshToken: String
});



module.exports = mongoose.model("User", userSchema);