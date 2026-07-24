
const express = require("express");
const router = express.Router();

const classController = require("../controllers/ClassController");

// Trang chủ
router.get("/", (req, res) => {
    res.send("Class API đang chạy");
});

// Lấy tất cả sách
router.get("/list", classController.index);

// Lấy 1 sách
router.get("/:id", classController.show);

// Thêm sách
router.post("/add", classController.store);

// Cập nhật sách
router.put("/:id", classController.update);

// Xóa sách
router.delete("/:id", classController.destroy);

module.exports = router;