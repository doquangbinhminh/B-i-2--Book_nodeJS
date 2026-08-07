
const express = require("express");
const router = express.Router();

const classController = require("../controllers/ClassController");
const bookMiddleware = require("../middleware/BookMiddleware");
const authMiddleware = require("../middleware/authMiddleware");


// Trang chủ
router.get("/", (req, res) => {
    res.send("Class API đang chạy");
});

// Lấy tất cả sách
router.get("/list", classController.index);

// Lấy 1 sách
router.get("/:id",authMiddleware, classController.show);

// Thêm sách
router.post("/",bookMiddleware,authMiddleware, classController.store);

// Cập nhật sách
router.put("/:id",authMiddleware, classController.update);

// Xóa sách
router.delete("/",authMiddleware, classController.destroy);

module.exports = router;