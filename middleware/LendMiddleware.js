const User = require("../models/User");
const Book = require("../models/Book");


module.exports = async(req, res, next) => {
    const { userId, bookId, lendDay, giveBackDay } = req.body;

    // Kiểm tra userId
    if (!userId) {
        return res.status(400).json({
            message: "UserId không được để trống"
        });
    }

    // Kiểm tra bookId
    if (!bookId) {
        return res.status(400).json({
            message: "BookId không được để trống"
        });
    }

     const user = await User.findById(userId);

    if (!user) {
        return res.status(404).json({
            message: "Không tìm thấy User"
        });
    }

    // Kiểm tra Book có tồn tại
    const book = await Book.findById(bookId);

    if (!book) {
        return res.status(404).json({
            message: "Không tìm thấy Book"
        });
    }

    // Kiểm tra ngày mượn
    if (!lendDay) {
        return res.status(400).json({
            message: "Ngày mượn không được để trống"
        });
    }

    // Kiểm tra ngày trả
    if (!giveBackDay) {
        return res.status(400).json({
            message: "Ngày trả không được để trống"
        });
    }

    // Kiểm tra ngày trả phải sau ngày mượn
    if (new Date(giveBackDay) < new Date(lendDay)) {
        return res.status(400).json({
            message: "Ngày trả phải sau ngày mượn"
        });
    }

    next();
};