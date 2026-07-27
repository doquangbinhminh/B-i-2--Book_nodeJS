const mongoose = require("mongoose");

const lendSchema = new mongoose.Schema({
    userId: String,
    bookId: String,
    lendDay: Date,
    giveBackDay: Date,  
});

module.exports = mongoose.model("Lend", lendSchema);