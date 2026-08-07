const express = require("express");
const router = express.Router();

const lendController = require("../controllers/LendController");
const lendMiddleware = require("../middleware/LendMiddleware");
const authMiddleware = require("../middleware/authMiddleware");

// Trang chủ
router.get("/", (req, res) => {
    res.send("Lend API đang chạy");
});

// Lấy tất cả phiếu mượn
router.get("/list",authMiddleware, lendController.index);

// Lấy 1 phiếu mượn
router.get("/:id",authMiddleware, lendController.show);

// Thêm phiếu mượn
router.post("/", lendMiddleware,authMiddleware, lendController.store);

// Cập nhật phiếu mượn
router.put("/:id",authMiddleware, lendController.update);

// Xóa phiếu mượn
router.delete("/:id",authMiddleware, lendController.destroy);

module.exports = router;