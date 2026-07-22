const mongoose = require("mongoose");


const classSchema = new mongoose.Schema({
    id:Number,
    nameClass: String,
    numberStudent: Number,
    
});


module.exports = mongoose.model("Class", classSchema);