const Book = require("../models/Book");

// =================== CREATE (Thêm) ===================
exports.store = async (req, res) => {
    const book = await Book.create(req.body); // CREATE

    res.json({
        message: "Thêm sách thành công",
        book,
    });
};

// =================== READ ALL (Lấy tất cả) ===================
exports.index = async (req, res) => {
    const books = await Book.find(); // READ ALL

    res.json(books);
};

// =================== READ ONE (Lấy 1) ==  =================
exports.show = async (req, res) => {
    const book = await Book.findById(req.params.id); // READ ONE

    res.json(book);
};

// =================== UPDATE (Cập nhật) ===================
exports.update = async (req, res) => {
    const book = await Book.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    ); // UPDATE

    res.json(book);
};

// =================== DELETE (Xóa) ===================
exports.destroy = async (req, res) => {
    const book = await Book.findByIdAndDelete(req.params.id); // DELETE

    res.json(book);
};