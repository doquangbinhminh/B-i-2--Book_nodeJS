
const express = require("express");
const router = express.Router();

const bookController = require("../controllers/BookController");

// Trang chủ
router.get("/", (req, res) => {
    res.send("Book API đang chạy");
});

// Lấy tất cả sách
router.get("/list", bookController.index);

// Lấy 1 sách
router.get("/:id", bookController.show);

// Thêm sách
router.post("/add", bookController.store);

// Cập nhật sách
router.put("/:id", bookController.update);

// Xóa sách
router.delete("/:id", bookController.destroy);

module.exports = router;