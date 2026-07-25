const express = require("express");
const router = express.Router();

const lendController = require("../controllers/LendController");
const lendMiddleware = require("../middleware/LendMiddleware");

// Trang chủ
router.get("/", (req, res) => {
    res.send("Lend API đang chạy");
});

// Lấy tất cả phiếu mượn
router.get("/list", lendController.index);

// Lấy 1 phiếu mượn
router.get("/:id", lendController.show);

// Thêm phiếu mượn
router.post("/", lendMiddleware, lendController.store);

// Cập nhật phiếu mượn
router.put("/:id", lendController.update);

// Xóa phiếu mượn
router.delete("/:id", lendController.destroy);

module.exports = router;