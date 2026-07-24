
const express = require("express");
const router = express.Router();

const userController = require("../controllers/UserController");

// Trang chủ
router.get("/", (req, res) => {
    res.send("User API đang chạy");
});

// Lấy tất cả 
router.get("/list", userController.index);

// Lấy 1 
router.get("/:id", userController.show);

// Thêm
router.post("/add", userController.store);

// Cập nhật 
router.put("/:id", userController.update);

// Xóa sách
router.delete("/:id", userController.destroy);

module.exports = router;