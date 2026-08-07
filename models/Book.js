const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    price: Number,
    bookImgUrl: String
});



module.exports = mongoose.model("Book", bookSchema);