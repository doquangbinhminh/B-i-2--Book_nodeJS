
const express = require("express");
const router = express.Router();

const userController = require("../controllers/UserController");
const userAgeMiddleware = require("../middleware/userAgeMiddleware");

// Thêm user
router.post("/add", userAgeMiddleware, userController.store);

// Lấy tất cả user
router.get("/", userController.index);

// Lấy 1 user
router.get("/:id", userController.show);

// Sửa user
router.put("/:id", userController.update);

// Xóa user
router.delete("/:id", userController.destroy);

module.exports = router;