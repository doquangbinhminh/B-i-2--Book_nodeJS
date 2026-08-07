
const express = require("express");
const router = express.Router();

const bookController = require("../controllers/BookController");
const bookMiddleware = require("../middleware/BookMiddleware");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Trang chủ
router.get("/", (req, res) => {
    res.send("Book API đang chạy");
});

// Lấy tất cả sách
router.get("/list",authMiddleware, bookController.index);

// Lấy 1 sách
router.get("/:id",authMiddleware, bookController.show);

// Thêm sách
router.post(
    "/",
    authMiddleware,
    upload.single("bookImg"),
    bookMiddleware,
    bookController.store
);

// Cập nhật sách
router.put("/:id",authMiddleware, bookController.update);

// Xóa sách
router.delete("/:id",authMiddleware, bookController.destroy);

module.exports = router;