
const express = require("express");
const router = express.Router();

const userController = require("../controllers/UserController");
const userMiddleware = require("../middleware/userMiddleware");

// Thêm user
router.post("/", userMiddleware, userController.store);

// Lấy tất cả user
router.get("/", userController.index);

// Lấy 1 user
router.get("/:id", userController.show);

// Sửa user
router.put("/:id", userController.update);

// Xóa user
router.delete("/:id", userController.destroy);

module.exports = router;