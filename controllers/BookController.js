const Book = require("../models/Book");
// =================== CREATE (Thêm) ===================
exports.store = async (req, res) => {
     console.log(req.body);

     
    console.log(req.file);

       if (!req.file) {
        return res.status(400).json({
            message: "Vui lòng chọn ảnh sách"
        });
    }
    const book = await Book.create({
    title: req.body.title,
    author: req.body.author,
    price: req.body.price,
    bookImgUrl: "/uploads/" + req.file.filename
});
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

